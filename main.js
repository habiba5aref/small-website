

  let searchIcon = document.getElementById("searchIcon");
  let searchInput = document.getElementById("searchInput");
  let cartCount = document.getElementById("cartCount");
  let cartItems = document.getElementById("cartItems");
  let checkoutBtn = document.getElementById("checkoutBtn");
  let count = 0;
  const cart = {};

  // Toggle search input and filter
  searchIcon.addEventListener("click", () => {
    searchInput.classList.toggle("show");
    searchInput.focus();
    filterProducts();
  });

  searchInput.addEventListener("input", filterProducts);

  function filterProducts() {
    const filter = searchInput.value.toLowerCase();
    document.querySelectorAll(".card").forEach(card => {
      const productName = card.querySelector(".card-title").textContent.toLowerCase();
      card.parentElement.style.display = productName.includes(filter) ? "block" : "none";
    });
  }

  // Add to cart
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      const productName = card.querySelector(".card-title").textContent;
      const price = parseInt(card.querySelector(".card-text").textContent.replace("$",""));

      count++;
      cartCount.textContent = count;

      if (cart[productName]) {
        cart[productName].quantity++;
        cart[productName].element.textContent = `${productName} x${cart[productName].quantity}`;
      } else {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = `${productName} x1`;
        cartItems.appendChild(li);
        cart[productName] = { element: li, quantity: 1, price };
      }
    });
  });

  // Checkout button functionality
  checkoutBtn.addEventListener("click", () => {
    if (count === 0) {
      alert("Your cart is empty!");
      return;
    }

    let total = 0;
    const items = [];

    for (let name in cart) {
      const qty = cart[name].quantity;
      const price = cart[name].price;
      total += qty * price;
      items.push(`${name} x${qty}`);
    }

    alert(`You bought:\n${items.join("\n")}\nTotal: $${total}`);

    // Reset cart
    cartItems.innerHTML = "";
    cartCount.textContent = 0;
    count = 0;
    for (let key in cart) delete cart[key];
  });

  // Prevent actual form submission
  document.getElementById("loginForm").addEventListener("submit", e => e.preventDefault());
  document.getElementById("registerForm").addEventListener("submit", e => e.preventDefault());







