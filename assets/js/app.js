let BaseURL = 'https://fakestoreapi.com'; 

let productUrl = `${BaseURL}/products`;


let productArr= [];


const productForm = document.getElementById('productForm');
const productContainer = document.getElementById('productContainer');
const titleControl= document.getElementById('title');
const priceControl= document.getElementById('price');
const imgControl= document.getElementById('img');

const addProduct= document.getElementById('addProduct');
const updateProduct= document.getElementById('updateProduct');
const spinner= document.getElementById('spinner')


function snackbar(msg,icon){ 
          swal.fire({ 
              title:msg ,
              icon:icon ,
              timer:3000
          })
}


function createProduct(arr){ 
     let res = "  "; 
     arr.forEach((ele)=>{ 
             res +=`<div class="col-md-4 mb-4 " id=${ele.id}>
                <div class="card">
                    <div class="card-header">
                        <h3>${ele.title}</h3>
                        <h4 class="badge badge-info price">${ele.price}$</h4>
                    </div>

                    <div class="card-body">
                           <img src="${ele.image}" alt="">
                    </div>
                    <div class="card-footer d-flex justify-content-between align-items-center">
                        <button  onclick="onEdit(this)" class="btn btn-inline-block btn-outline-primary" >Edit</button>
                        <button  onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Delete</button>
                    </div>
                </div>
            </div>` 
     }); 
     productContainer.innerHTML=  res ;      
 
}



function fetchProduct(){ 
          spinner.classList.remove('d-none');
    let xhr = new XMLHttpRequest() ; 
        xhr.open('GET', productUrl)
        xhr.send(null); 
        xhr.onload=function(){ 
          if(xhr.status>=200 && xhr.status<=299){ 
                  productArr= JSON.parse(xhr.response);
                 
                 createProduct(productArr);
          spinner.classList.add('d-none');
              
            }else{ 
          spinner.classList.add('d-none');

                 snackbar('Failed to call api', 'error');  
            }
        } 



}


fetchProduct();




function onSubmit(eve){
     eve.preventDefault(); 

 let newObj= { 
      title:titleControl.value ,
      price:priceControl.value , 
      image:imgControl.value 

    }
 
     productArr.unshift(newObj);
       
     spinner.classList.remove('d-none');
    
    let xhr = new XMLHttpRequest() ; 
       xhr.open('POST', productUrl);
       xhr.send(JSON.stringify(newObj));
       
       xhr.onload = function (){ 
         if(xhr.status>=200 && xhr.status<=299){ 
             
            let res= JSON.parse(xhr.response);
            console.log(res);
              let div= document.createElement('div'); 
                 div.className ="col-md-4"
                 div.id = res.id;
                 div.innerHTML= `<div class="card productCard">
                                    <div class="card-header">
                                        <h3>${newObj.title}</h3>
                                        <h4 class="badge badge-info">${newObj.price}$</h4>
                                    </div>

                                    <div class="card-body">
                                        <img src="${newObj.image}" alt="">
                                    </div>
                                    <div class="card-footer d-flex justify-content-between align-items-center">
                                        <button  onclick="onEdit(this)" class="btn btn-inline-block btn-outline-info" >Edit</button>
                                        <button  onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Delete</button>
                                    </div>
                                </div>` 
                  productContainer.prepend(div);
                                
                  productForm.reset();              
                 spinner.classList.add('d-none');
             }else{ 
                 spinner.classList.add('d-none');
                snackbar('Failed to submit', 'error');
             }
       }


}


function onRemove(ele){
         let removeId= ele.closest('.col-md-4').id;
       
         let removeUrl = `${BaseURL}/products/${removeId}`;

         Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
                }).then((result) => {
                if (result.isConfirmed) { 
                        let xhr= new XMLHttpRequest() ;
                              xhr.open('DELETE', removeUrl);
                              xhr.send(null) 
                           
                              xhr.onload= function(){ 
                                if(xhr.status>=200 && xhr.status<=299){ 
                                     ele.closest('.col-md-4').remove();   
                                   
                                 }else{ 
                                    snackbar('Failed to remove','error');
                                 }    
                                  
                    
                             } 
                      }
                });


    }




function onEdit(ele){ 
    
      let editId= ele.closest('.col-md-4').id;
         localStorage.setItem("EditId", editId);
      let editUrl = `${BaseURL}/products/${editId}`; 


       //Disable delete button... 

         document.querySelectorAll('.btn-outline-danger').forEach(btn=>{ 
                   btn.disabled=true;
         })

            spinner.classList.remove('d-none')
      let xhr = new XMLHttpRequest() ; 
          xhr.open('GET', editUrl);
          xhr.send(null);
          
          xhr.onload = function(){ 
            if(xhr.status>=200 && xhr.status<=299){ 
                 
                let editObj = JSON.parse(xhr.response); 
                 
                  titleControl.value=editObj.title;
                  priceControl.value=editObj.price; 
                  imgControl.value= editObj.image;

                  addProduct.classList.add('d-none');
                  updateProduct.classList.remove('d-none');
                 
                     spinner.classList.add('d-none');
                    window.scrollTo({top:0,behavior:'smooth'});

              }else{ 
                 spinner.classList.add('d-none');
                 snackbar('Failed to call Product', 'error');  
              }
          }

    }    





function onUpdate(){ 
        let updateId= localStorage.getItem('EditId'); 
        
        let updateUrl = `${BaseURL}/products/${updateId}`;

       let updateObj = { 
          title:titleControl.value,
          price:priceControl.value,
          image:imgControl.value 
       }
 
          spinner.classList.remove('d-none');
          
       let xhr = new XMLHttpRequest();
          xhr.open('PATCH',updateUrl);
          xhr.send(JSON.stringify(updateObj));
          
          xhr.onload= function(){ 
              if(xhr.status>=200 && xhr.status<=299){ 
                  let col =document.getElementById(updateId);
                     col.innerHTML =`<div class="card productCard">
                                    <div class="card-header">
                                        <h3>${updateObj.title}</h3>
                                        <h4 class="badge badge-info">${updateObj.price}$</h4>
                                    </div>

                                    <div class="card-body">
                                        <img src="${updateObj.image}" alt="">
                                    </div>
                                    <div class="card-footer d-flex justify-content-between align-items-center">
                                        <button  onclick="onEdit(this)" class="btn btn-inline-block btn-outline-info" >Edit</button>
                                        <button  onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Delete</button>
                                    </div>
                                </div>` 
               
                addProduct.classList.remove('d-none');
                updateProduct.classList.add('d-none');
                
                document.querySelectorAll('.btn-outline-danger').forEach(btn=>{ 
                   btn.disabled=false;
                   
                }) 
                productForm.reset(); 
                spinner.classList.add('d-none');
                snackbar('product updated successfully...!', 'success');
                 
                 col.scrollIntoView({block:'center',behavior:'smooth'}); 
            }else{ 
                  spinner.classList.add('d-none');
                  snackbar('Failed to update...!', 'error');
                }    
          }
}










productForm.addEventListener('submit', onSubmit)
updateProduct.addEventListener('click', onUpdate)
