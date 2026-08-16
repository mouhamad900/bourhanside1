(function () {
  "use strict";

  var PRODUCTS = Array.isArray(window.BORHAN_PRODUCTS) ? window.BORHAN_PRODUCTS : [];

  var CATEGORY_LABELS = {
    all: "All Products",
    sportswear: "Sportswear & Hoodies",
    "athletic-shoes": "Athletic Shoes",
    "casual-shoes": "Casual Shoes",
    "formal-shoes": "Formal Shoes",
    shorts: "Shorts",
    socks: "Socks"
  };

  var CATEGORY_ORDER = [
    "sportswear",
    "athletic-shoes",
    "casual-shoes",
    "formal-shoes",
    "shorts",
    "socks"
  ];

  var activeCategory = "all";
  var searchTerm = "";
  var sortMode = "featured";

  var shelvesContainer = document.getElementById("productShelves");
  var categoryButtons = document.getElementById("categoryButtons");
  var searchInput = document.getElementById("searchInput");
  var sortSelect = document.getElementById("sortSelect");

  function money(value) {
    return "$" + Number(value || 0).toFixed(2);
  }

  function filteredProducts() {
    var result = PRODUCTS.filter(function (product) {
      var categoryMatches = activeCategory === "all" || product.category === activeCategory;
      var text = ((product.name || "") + " " + (product.description || "") + " " + (CATEGORY_LABELS[product.category] || "")).toLowerCase();
      var searchMatches = text.indexOf(searchTerm.toLowerCase()) !== -1;
      return categoryMatches && searchMatches;
    });

    result = result.slice();

    if (sortMode === "price-low") result.sort(function (a, b) { return Number(a.price) - Number(b.price); });
    if (sortMode === "price-high") result.sort(function (a, b) { return Number(b.price) - Number(a.price); });
    if (sortMode === "name") result.sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });

    return result;
  }

  function productCard(product) {
    var image = product.image || "assets/products/placeholder.svg";
    var badge = product.badge ? '<span class="product-badge">' + product.badge + '</span>' : "";

    return '' +
      '<article class="product-card">' +
        '<div class="product-image-wrap">' +
          '<img src="' + image + '" alt="' + (product.name || "Product") + '" loading="lazy">' +
          badge +
        '</div>' +
        '<div class="product-body">' +
          '<div class="product-category">' + (CATEGORY_LABELS[product.category] || "Product") + '</div>' +
          '<h4 class="product-title">' + (product.name || "Unnamed Product") + '</h4>' +
          '<p class="product-description">' + (product.description || "") + '</p>' +
          '<div class="product-footer">' +
            '<span class="product-price">' + money(product.price) + '</span>' +
            '<a class="product-btn" href="#contact">Ask About It</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderCategoryButtons() {
    if (!categoryButtons) return;

    var keys = Object.keys(CATEGORY_LABELS);
    categoryButtons.innerHTML = keys.map(function (key) {
      var activeClass = key === activeCategory ? " active" : "";
      return '<button class="category-button' + activeClass + '" type="button" data-category="' + key + '">' + CATEGORY_LABELS[key] + '</button>';
    }).join("");

    var buttons = categoryButtons.querySelectorAll("[data-category]");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeCategory = button.getAttribute("data-category") || "all";
        renderCategoryButtons();
        renderShelves();
      });
    });
  }

  function renderShelves() {
    if (!shelvesContainer) return;

    var products = filteredProducts();

    if (!products.length) {
      shelvesContainer.innerHTML = '<div class="empty-state">No products found. Try another category or search term.</div>';
      return;
    }

    var categories = activeCategory === "all" ? CATEGORY_ORDER : [activeCategory];

    shelvesContainer.innerHTML = categories.map(function (category) {
      var items = products.filter(function (product) {
        return product.category === category;
      });

      if (!items.length) return "";

      return '' +
        '<section class="product-shelf">' +
          '<div class="shelf-header">' +
            '<h3>' + CATEGORY_LABELS[category] + '</h3>' +
            '<span class="shelf-count">' + items.length + ' product' + (items.length === 1 ? "" : "s") + '</span>' +
          '</div>' +
          '<div class="product-grid">' + items.map(productCard).join("") + '</div>' +
        '</section>';
    }).join("");
  }

  if (searchInput) {
    searchInput.addEventListener("input", function (event) {
      searchTerm = event.target.value.trim();
      renderShelves();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", function (event) {
      sortMode = event.target.value;
      renderShelves();
    });
  }

  var menuToggle = document.getElementById("menuToggle");
  var mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("open");
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
      });
    });
  }

  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var form = new FormData(contactForm);
      var name = form.get("name") || "Customer";
      var email = form.get("email") || "";
      var message = form.get("message") || "";

      var subject = encodeURIComponent("Borhan Side inquiry from " + name);
      var body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);

      window.location.href = "mailto:your@email.com?subject=" + subject + "&body=" + body;
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  renderCategoryButtons();
  renderShelves();
})();
