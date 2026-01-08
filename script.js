// references
const productsContainer = document.getElementById("productsContainer");
const cartContainer = document.getElementById("cartContainer");
const feedbackElement = document.getElementById("feedback");
const result = document.getElementById("resultPrice");
const sortByPriceBtn = document.getElementById("sortByPrice");
const clearCartBtn = document.getElementById("clearCart");

// default products
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
  },
  {
    id: 2,
    name: "Phone",
    price: 20000,
  },
  {
    id: 3,
    name: "Tablet",
    price: 5000,
  },
  {
    id: 4,
    name: "Smartwatch",
    price: 500,
  },
  {
    id: 5,
    name: "Headphones",
    price: 500,
  },
];

// empty cart
const cart = [];

clearCartBtn.addEventListener("click", clearCart);

sortByPriceBtn.addEventListener("click", sortByPrice);

function clearCart() {
  cart.length = 0;
  renderCartDetails();
  updateUserFeedback("Cart is cleared", "success");
}

function sortByPrice() {
  cart.sort(function (item1, item2) {
    return item1.price - item2.price;
  });
  renderCartDetails();
}

// rendering the products
function renderProductDetails() {
  products.forEach(function (product) {
    //   const productRow = `<div class = "product-row">
    //             <p>${product.name} - Rs. ${product.price}</p>
    //             <button>Add to cart</button>
    //         </div>
    //     `;
    //   productsContainer.insertAdjacentHTML("beforeend", productRow);
    const { name, id, price } = product;
    const divElement = document.createElement("div");
    divElement.className = "product-row";
    divElement.innerHTML = `
  <p>${name} - Rs. ${price}</p>
  <button onclick ="addToCart(${id})">Add to cart</button>
  
  `;
    productsContainer.appendChild(divElement);
  });
}

function renderCartDetails() {
  cartContainer.innerHTML = "";
  cart.forEach(function (product) {
    const { id, name, price } = product;
    const cartItemRow = `
   <div class="product-row">
          <p>${name} - Rs. ${price}</p>
          <button onclick="removedFromCart(${id})">Remove</button>
        </div>`;
    cartContainer.insertAdjacentHTML("beforeend", cartItemRow);
  });

  // let totalPrice = 0;
  // for (let i = 0; i < cart.length; i++) {
  //   totalPrice += cart[i].price;
  // }

  let totalPrice = cart.reduce(function (totalSum, curr) {
    return totalSum + curr.price;
  }, 0);
  result.textContent = `Rs. ${totalPrice}`;
}

// add to cart product details
function addToCart(id) {
  // console.log("add to cart clicked", id);

  // check if the product already available in the cart

  const isProductAvailable = cart.some((product) => product.id === id);

  if (isProductAvailable) {
    updateUserFeedback("Item is already added to the cart", "fail");
    return;
  }
  // const productToAdd = products.find(function (product) {
  //   return product.id === id;
  // });
  const productToAdd = products.find((product) => product.id === id);

  cart.push(productToAdd);
  renderCartDetails();
  // const cartItem = `
  //  <div class="product-row">
  //         <p>${name} - Rs. ${price}</p>
  //         <button onclick="removedFromCart(${id})">Remove</button>
  //       </div>`;
  // cartContainer.insertAdjacentHTML("beforeend", cartItem);
  updateUserFeedback(`${productToAdd.name} is added to the cart`, "success");
}

// removed from cart
function removedFromCart(id) {
  // console.log("removed item", id);
  // const updatedCart = cart.filter(function (product) {
  //   return product.id !== id;
  // });
  const productfeedback = cart.find((product) => product.id == id);
  const productIndex = cart.findIndex((product) => product.id === id);
  cart.splice(productIndex, 1);
  updateUserFeedback(
    `${productfeedback.name} is removed from the cart`,
    "success"
  );

  renderCartDetails();
}

let timerId;
function updateUserFeedback(msg, type) {
  clearTimeout(timerId);
  feedbackElement.style.display = "block";
  if (type === "success") {
    feedbackElement.style.backgroundColor = "green";
  }
  if (type === "fail") {
    feedbackElement.style.backgroundColor = "red";
  }

  feedbackElement.textContent = msg;

  timerId = setTimeout(function () {
    feedbackElement.style.display = "none";
  }, 3000);
}

// rendering products
renderProductDetails();
