const cart = [];

const cartDiv = document.getElementById("cartitems");
const total = document.getElementById("total");
const expensive = document.getElementById("expensive");

function addtocart(name, price){
    const existingproduct = cart.find(
        product => product.name === name
    );
    if(existingproduct){
        existingproduct.quantity++;
    }else{
        cart.push({
            name:name,
            price:price,
            quantity:1
        });
    }
    rendercart()
}
function rendercart() {
    cartDiv.innerHTML = "";
    let totalprice = 0;
    cart.forEach((product, index) => {
        cartDiv.innerHTML +=`
    <div class="cartitem">
    <h4>${product.name}</h4>
    <p>${product.price}₾</p>
    <button onclick="decreasequantity(${index})">-</button>
    <span>${product.quantity}</span>
    <button class="btn2" onclick="deleteproduct(${index})">Delete</button>
    </div>
        `;
        totalprice += product.price * product.quantity;
    });
    total.textContent = totalprice;
    if(cart.length>0){
        let mostExpensive = cart[0];
        cart.forEach(product => {
            if(product.price > mostExpensive.price){
                mostExpensive = product
            }
        });
        expensive.textContent =`
        ${mostExpensive.name}-${mostExpensive.price}₾
        `
    }else{
        expensive.textContent = "None"
    }
}
function increasequantity(index){
    if(cart[index].quantity >1){
        cart[index].quantity++;
    }
    rendercart()
}
function decreasequantity(index){
    if(cart[index].quantity >1){
        cart[index].quantity--;
    }
    rendercart()
}
function deleteproduct(index){
    cart.splice(index,1);
    rendercart()
}