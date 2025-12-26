 let products = document.querySelector(".products")
 let chProducts = localStorage.getItem("choosinproducts")
 let chProductsd= JSON.parse(chProducts) || []
if(chProducts.length>0){
   drow()

}else{
    products.innerHTML ="You dont choosed any thing  "
}
function drow (){
     
    let y = chProductsd.map((item)=>{return `
         <div class="product_item">
        <img class="product_item_img" src="${item.imageUrl}" alt="">
        <div class="product_item_desc">
            <h2>${item.title}</h2>
            <p>the new mobile from oppo company 6-2022</p>
            <span>${item.color}</span>
        </div>
        <div class="product_item_action">
         <button class="add_to_cart" onClick="removeFromoCart(${item.id})">Remove Product </button>
        
        </div>
    </div>

`
    
}).join('')

if(chProductsd.length === 0){
        products.innerHTML = "You don't have any chosen products"
        
    }else{
products.innerHTML=y
    }
}
