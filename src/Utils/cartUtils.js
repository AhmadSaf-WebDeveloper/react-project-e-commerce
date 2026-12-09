// local storage -> save the cart inside it 
// localStorage.setItem, localStorage.getItem

//function to save the cart
export const saveCart = (cart) => {
    localStorage.setItem('cart', JSON.stringify(cart));
}


//function to get the cart 
export const getCart = () => {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}
// cart = [{id,quantity}, {id,quantity} ]

//function to update the cart 

export const addToCart = (productId) => {
    let cart = getCart();
    // id already exist  => 
    //new id
    //check if product already exist in cart or no
    const existing = cart.find((item) => item.id === productId);
    //id already existing 

    if (existing) {
        existing.quantity++;
    }
    else {
        //new id 
        cart.push({ id: productId, quantity: 1 })
    }
    //update the local storage
    saveCart(cart);
}

