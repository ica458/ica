const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");

let cartItems = 0;
let toastTimer;

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

document.querySelectorAll(".quick-add").forEach(button => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = cartItems;
    showToast(`${button.dataset.name} ditambahkan ke keranjang`);
  });
});

document.getElementById("cartButton").addEventListener("click", () => {
  if (cartItems === 0) {
    showToast("Keranjang kamu masih kosong.");
  } else {
    showToast(`Ada ${cartItems} produk di keranjang. Fitur checkout bisa ditambahkan berikutnya.`);
  }
});

document.querySelectorAll(".filter").forEach(filterButton => {
  filterButton.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(button => button.classList.remove("active"));
    filterButton.classList.add("active");

    const selected = filterButton.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
