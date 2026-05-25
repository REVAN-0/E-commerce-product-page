const mainImage =
  document.getElementById("mainImage");

const thumbs =
  document.querySelectorAll(".thumb");

const quantity =
  document.getElementById("quantity");

const plusBtn =
  document.getElementById("plusBtn");

const minusBtn =
  document.getElementById("minusBtn");

const addToCart =
  document.getElementById("addToCart");

const cartContent =
  document.getElementById("cartContent");

const cartCount =
  document.getElementById("cartCount");

const cartIcon =
  document.getElementById("cartIcon");

const cartBox =
  document.getElementById("cartBox");

const lightbox =
  document.getElementById("lightbox");

const closeLightbox =
  document.getElementById("closeLightbox");

const lightboxImage =
  document.getElementById("lightboxImage");

const lightboxThumbs =
  document.querySelectorAll(".lightbox-thumb");

const prevBtn =
  document.getElementById("prevBtn");

const nextBtn =
  document.getElementById("nextBtn");

let qty = 0;

let currentIndex = 0;

const images = [
  "./images/image-product-1.jpg",
  "./images/image-product-2.jpg",
  "./images/image-product-3.jpg",
  "./images/image-product-4.jpg"
];


thumbs.forEach((thumb, index) => {

  thumb.addEventListener("click", () => {

    mainImage.src =
      thumb.dataset.full;

    currentIndex = index;

    thumbs.forEach((t) => {
      t.classList.remove("active-thumb");
    });

    thumb.classList.add("active-thumb");

  });

});



mainImage.addEventListener("click", () => {

  if(window.innerWidth <= 768) return;

  lightbox.classList.remove("hidden");

  lightboxImage.src =
    images[currentIndex];

});

closeLightbox.addEventListener("click", () => {

  lightbox.classList.add("hidden");

});

lightboxThumbs.forEach((thumb, index) => {

  thumb.addEventListener("click", () => {

    currentIndex = index;

    updateLightbox();

  });

});

function updateLightbox(){

  lightboxImage.src =
    images[currentIndex];

  lightboxThumbs.forEach((thumb) => {
    thumb.classList.remove("active-thumb");
  });

  lightboxThumbs[currentIndex]
    .classList.add("active-thumb");

}

nextBtn.addEventListener("click", () => {

  currentIndex++;

  if(currentIndex >= images.length){
    currentIndex = 0;
  }

  updateLightbox();

});

prevBtn.addEventListener("click", () => {

  currentIndex--;

  if(currentIndex < 0){
    currentIndex = images.length - 1;
  }

  updateLightbox();

});



plusBtn.addEventListener("click", () => {

  qty++;

  quantity.textContent = qty;

});

minusBtn.addEventListener("click", () => {

  if(qty > 0){

    qty--;

    quantity.textContent = qty;

  }

});



addToCart.addEventListener("click", () => {

  if(qty === 0) return;

  cartCount.textContent = qty;

  cartContent.innerHTML = `

    <div class="cart-product">

      <img
        src="./images/image-product-1-thumbnail.jpg"
        alt=""
      >

      <div class="cart-info">

        <p>
          Fall Limited Edition Sneakers
        </p>

        <p>
          $125.00 x ${qty}
          <strong>
            $${125 * qty}.00
          </strong>
        </p>

      </div>

      <img
        src="./images/icon-delete.svg"
        class="delete-btn"
        id="deleteBtn"
        alt=""
      >

    </div>

    <button class="checkout-btn">
      Checkout
    </button>

  `;

  const deleteBtn =
    document.getElementById("deleteBtn");

  deleteBtn.addEventListener("click", () => {

    qty = 0;

    quantity.textContent = 0;

    cartCount.textContent = 0;

    cartContent.innerHTML = `
      <p class="empty-cart">
        Your cart is empty.
      </p>
    `;

  });

});



cartIcon.addEventListener("click", () => {

  cartBox.classList.toggle("hidden");

});