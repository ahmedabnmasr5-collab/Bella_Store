// سلايدر تلقائي للصفحة الرئيسية
let currentSlide = 0;
const slides = document.querySelectorAll(".slider img");
setInterval(() => {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}, 5000);

// سلايدر داخل كل منتج
document.querySelectorAll(".product").forEach(product => {
  let imgs = product.querySelectorAll(".product-slider img");
  if (imgs.length > 1) {
    let index = 0;
    setInterval(() => {
      imgs[index].classList.remove("active");
      index = (index + 1) % imgs.length;
      imgs[index].classList.add("active");
    }, 3000);
  }
});

// نافذة اختيار طريقة التواصل
let selectedProduct = "";
document.querySelectorAll(".buy-btn").forEach(btn => {
  btn.addEventListener("click", function(e) {
    e.preventDefault();
    selectedProduct = this.closest(".product").querySelector("h3").innerText;
    document.getElementById("contactModal").style.display = "flex";
  });
});

document.getElementById("whatsappBtn").addEventListener("click", function() {
  window.open(`https://wa.me/201558243059?text=أريد شراء ${encodeURIComponent(selectedProduct)}`,"_blank");
});

document.getElementById("instagramBtn").addEventListener("click", function() {
  window.open(`https://instagram.com/1.bella__store?text=أريد شراء ${encodeURIComponent(selectedProduct)}`,"_blank");
});

function closeModal() {
  document.getElementById("contactModal").style.display = "none";
}

