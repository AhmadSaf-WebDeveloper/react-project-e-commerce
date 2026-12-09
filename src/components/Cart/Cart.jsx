import { useEffect, useState } from "react";
import { getCart } from "../../Utils/cartUtils";

function Cart() {
  //products
  const products = [
    //api call : get products from backend =? later on we will fetch product from API.
    {
      id: 1,
      image: "/images/harbsew-logo-640w.webp",
      imageAlt: "Juki DDL-8700 industrial sewing machine",
      inStock: true,
      title: "Juki DDL-8700",
      specs: ["5,500 SPM High-Speed Lockstitch", "Quiet Servo Motor Included", "Light to Medium Fabrics"],
      price: 749.0,
      description: "High-speed industrial lockstitch machine ideal for tailoring workshops.",
      model: "DDL-8700-IND",
    },
    {
      id: 2,
      image: "/images/harbsew-logo-640w.webp",
      imageAlt: "Brother CS7000X computerized sewing machine",
      inStock: true,
      title: "Brother CS7000X",
      specs: ["70 Built-in Stitches", "Automatic Needle Threader", "Wide Table Included"],
      price: 239.99,
      description: "High-speed industrial lockstitch machine ideal for tailoring workshops.",
      model: "CS7000X-DOM",
    },
    {
      id: 3,
      image: "/images/harbsew-logo-640w.webp",
      imageAlt: "Janome HD3000 heavy-duty sewing machine",
      inStock: false,
      title: "Janome HD3000",
      specs: ["Heavy-Duty Aluminum Body", "18 Built-in Stitches", "Hard Cover Included"],
      price: 499.5,
      description: "High-speed industrial lockstitch machine ideal for tailoring workshops.",
      model: "HD3000-MECH",
    },
  ];

  const [items, setItems] = useState([]);
  //get the cart => on mount
  useEffect(() => {
    const savedCart = getCart();
    //map over each item in cart
    const merged = savedCart.map((cartItem) => {
      //search in all products for product where the id matches the id of item in cart
      const product = products.find((product) => product.id === cartItem.id);
      return { ...product, quantity: cartItem.quantity };
    });
    setItems(merged);
  }, []);

  const increment = (id) => {
       items.map(item => item.id === id? {...item, quantity:item.quantity+1} : item)
  }

  const decrememt = (id) => {
    items.map(item => item.id=id? {...item, quantity:item.quantity-1 }: item)
  }

  return (
    <section data-slot="cart-container" className="page-container max-w-4xl">
      <h2 data-slot="cart-title" className="mb-6 text-2xl font-bold text-heading">
        Shopping Cart
      </h2>

      {items.length === 0 ? (
        <p data-slot="empty-cart" className="surface-card p-8 text-center text-body-text">
          Cart is empty
        </p>)
        :
        (
          <div data-slot="cart-list" className="space-y-4">
            {items.map((item) => (

      <div key={item.id} data-slot="cart-item" className={`surface-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between`}>
          <div data-slot="cart-item-main" className="flex items-center gap-4">
                  <img data-slot="cart-item-img" src={item.image} alt={item.title}
                    className={`h-20 w-20 shrink-0 rounded-lg border border-subtle object-cover`}
                  />
                  <div data-slot="cart-item-info" className="space-y-1">
                    <h3 data-slot="cart-item-title" className="text-lg font-bold text-heading">
                      {item.title}
                    </h3>
                    <p data-slot="cart-item-desc" className="text-sm text-body-text">
                      {item.description}
                    </p>
                    <p data-slot="cart-item-price" className="text-sm font-semibold text-accent">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
            </div>

           <div data-slot="cart-item-actions" className={`flex flex-wrap items-center justify-between  gap-4 sm:justify-end`}>

           <div data-slot="cart-item-controls" className="flex items-center gap-2">
                    <button type="button" data-slot="cart-btn-decrement" className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-subtle bg-light-background font-semibold text-heading hover:bg-subtle`}
                      onClick={() => decrement(item.id)}
                    >
                      -
                    </button>

                    <span data-slot="cart-quantity" className="min-w-6 text-center font-semibold text-heading">
                      {item.quantity}{" "}
                    </span>

                    <button type="button" data-slot="cart-btn-increment" className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-subtle bg-light-background font-semibold text-heading hover:bg-subtle`}
                      onClick={() => increment(item.id)}>
                      +
                    </button>
             </div>

                  <button type="button" data-slot="cart-remove-btn" className={`cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50`}
                    onClick={() => removeItem(item.id)}>
                    Remove
                  </button>

                  <span data-slot="cart-item-total" className="min-w-20 text-right font-bold text-heading">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
            </div>
          </div>
            ))}

            <h3 data-slot="cart-total" className="pt-2 text-right text-xl font-bold text-heading">
              Total: $0.00
            </h3>
          </div>
        )}
    </section>
  );
}

export default Cart;
