const sampleSuppliers = [
  {
    id: 1,
    name: "Green Basket Farms",
    city: "Accra",
    category: "Fresh Produce",
    products: "Tomatoes, peppers, onions and carrots",
    minimum: "5 crates",
  },
  {
    id: 2,
    name: "Coastline Foods",
    city: "Tema",
    category: "Food & Drinks",
    products: "Rice, cooking oil, canned goods and fruit juice",
    minimum: "10 cartons",
  },
  {
    id: 3,
    name: "Loom & Thread",
    city: "Kumasi",
    category: "Fashion",
    products: "Cotton shirts, dresses, jeans and printed fabrics",
    minimum: "24 pieces",
  },
  {
    id: 4,
    name: "Circuit Hub",
    city: "Accra",
    category: "Electronics",
    products: "Headphones, phone chargers, cables and speakers",
    minimum: "12 pieces",
  },
  {
    id: 5,
    name: "Shea Valley",
    city: "Tamale",
    category: "Beauty & Care",
    products: "Shea butter, body lotion, black soap and hair oils",
    minimum: "20 jars",
  },
  {
    id: 6,
    name: "Everyday Housewares",
    city: "Kumasi",
    category: "Home & Kitchen",
    products: "Plates, bowls, glasses and cooking pots",
    minimum: "6 sets",
  },
  {
    id: 7,
    name: "Orchard Harvest",
    city: "Kumasi",
    category: "Fresh Produce",
    products: "Mangoes, pineapples, oranges and bananas",
    minimum: "3 crates",
  },
  {
    id: 8,
    name: "Golden Grain Traders",
    city: "Tamale",
    category: "Food & Drinks",
    products: "Rice, maize, millet, beans and flour",
    minimum: "5 bags",
  },
  {
    id: 9,
    name: "City Basics",
    city: "Accra",
    category: "Fashion",
    products: "T-shirts, polo shirts, caps and socks",
    minimum: "12 pieces",
  },
  {
    id: 10,
    name: "Portside Tech",
    city: "Tema",
    category: "Electronics",
    products: "Keyboards, laptop stands, monitors and USB hubs",
    minimum: "8 pieces",
  },
  {
    id: 11,
    name: "Bloom Essentials",
    city: "Tema",
    category: "Beauty & Care",
    products: "Shampoo, conditioner, face wash and sunscreen",
    minimum: "2 cartons",
  },
  {
    id: 12,
    name: "Hearth & Home",
    city: "Accra",
    category: "Home & Kitchen",
    products: "Towels, bedsheets, rugs and cushions",
    minimum: "10 sets",
  },
];

function readList(key) {
  try {
    return JSON.parse(localStorage.getItem("wholesaleLink." + key)) || [];
  } catch {
    return [];
  }
}

function saveList(key, items) {
  try {
    localStorage.setItem("wholesaleLink." + key, JSON.stringify(items));
    return true;
  } catch {
    alert("Could not save changes. Please allow browser storage and try again.");
    return false;
  }
}

let listings = [];
let savedIds = [];
let inquiries = [];
const categoryImages = {
  "Fresh Produce": "assets/produce.webp",
  Fashion: "assets/fashion.webp",
  Electronics: "assets/electronics.webp",
  "Beauty & Care": "assets/beauty.webp",
  "Food & Drinks": "assets/food.webp",
  "Home & Kitchen": "assets/home.webp",
};
const params = new URLSearchParams(location.search);
const savedOnly = document.body.id === "saved";
const filterText = document.getElementById("filter-text");
const filterCity = document.getElementById("filter-city");
const filterCategory = document.getElementById("filter-category");
const listingForm = document.getElementById("listing-form");
const contactForm = document.getElementById("contact-form");

function fillLocations() {
  const cities = [];
  for (const supplier of listings.concat(sampleSuppliers)) {
    if (!cities.includes(supplier.city)) cities.push(supplier.city);
  }

  cities.sort();
  for (const select of document.querySelectorAll("#search-city, #filter-city")) {
    const previousCity = select.value;
    select.length = 1;
    for (const city of cities) select.add(new Option(city, city));
    if (cities.includes(previousCity)) select.value = previousCity;
  }
}

function findSuppliers(searchText, city, category) {
  const keyword = searchText.trim().toLowerCase();

  return listings.concat(sampleSuppliers).filter(function (supplier) {
    const details =
      supplier.name + " " + supplier.products + " " + supplier.category;
    const matchesText = details.toLowerCase().includes(keyword);
    const matchesCity = city === "" || supplier.city === city;
    const matchesCategory = category === "" || supplier.category === category;
    return matchesText && matchesCity && matchesCategory;
  });
}

function updateSavedCount() {
  const count = document.getElementById("saved-count");
  count.textContent = savedIds.length;
  count.hidden = savedIds.length === 0;
}

function toggleSaved(id) {
  const index = savedIds.indexOf(id);
  if (index === -1) {
    savedIds.push(id);
  } else {
    savedIds.splice(index, 1);
  }
  saveList("saved", savedIds);
  updateSavedCount();
}

function supplierCard(supplier) {
  const card = document.createElement("article");
  card.className = "supplier-card";
  card.innerHTML = `
    <div class="card-heading">
      <img alt="" width="54" height="54" />
      <div>
        <h2></h2>
        <span class="location"><i data-lucide="map-pin"></i><span></span></span>
      </div>
      <button class="icon-button save"><i data-lucide="heart"></i></button>
    </div>
    <strong class="category"></strong>
    <p class="products"></p>
    <p>Min. order: <strong class="minimum"></strong></p>
    <div class="card-actions">
      <a class="button contact" aria-label="Contact supplier"><i data-lucide="mail"></i> Contact</a>
      <a class="button chat-link"><i data-lucide="message-circle"></i> Chat</a>
      <button class="icon-button remove" title="Remove listing" aria-label="Remove listing" hidden>
        <i data-lucide="trash-2"></i>
      </button>
    </div>`;
  card.querySelector("img").src = categoryImages[supplier.category];
  card.querySelector("h2").textContent = supplier.name;
  card.querySelector(".location span").textContent = supplier.city;
  card.querySelector(".category").textContent = supplier.category;
  card.querySelector(".products").textContent = supplier.products;
  card.querySelector(".minimum").textContent = supplier.minimum;

  const save = card.querySelector(".save");
  save.title = "Save " + supplier.name;
  save.setAttribute("aria-label", save.title);
  save.setAttribute("aria-pressed", savedIds.includes(supplier.id));
  save.onclick = function () {
    toggleSaved(supplier.id);
    save.setAttribute("aria-pressed", savedIds.includes(supplier.id));
    if (savedOnly) showResults();
  };

  card.querySelector(".contact").href = "contact.html?supplier=" + supplier.id;
  card.querySelector(".chat-link").href = "chat.html?supplier=" + supplier.id;

  if (supplier.email) {
    const remove = card.querySelector(".remove");
    remove.hidden = false;
    remove.onclick = function () {
      if (!confirm("Remove the listing for " + supplier.name + "?")) return;
      listings.splice(listings.indexOf(supplier), 1);
      saveList("listings", listings);
      if (savedIds.includes(supplier.id)) toggleSaved(supplier.id);
      fillLocations();
      showResults();
    };
  }
  return card;
}

function showResults() {
  let matches = findSuppliers(
    filterText.value,
    filterCity.value,
    filterCategory.value,
  );
  if (savedOnly)
    matches = matches.filter((supplier) => savedIds.includes(supplier.id));

  const list = document.getElementById("supplier-list");
  list.replaceChildren();
  for (const supplier of matches) list.append(supplierCard(supplier));
  document.getElementById("result-count").textContent =
    matches.length === 1 ? "1 supplier" : matches.length + " suppliers";
  document.getElementById("empty-results").hidden = matches.length > 0;
  document.getElementById("empty-title").textContent =
    savedOnly && !savedIds.length
      ? "No saved suppliers yet"
      : "No suppliers found";
  lucide.createIcons();
}

for (const button of document.querySelectorAll(".popular button")) {
  button.onclick = function () {
    document.getElementById("search-text").value = button.textContent;
    document.getElementById("search-form").requestSubmit();
  };
}

for (const select of document.querySelectorAll("#filter-category, #listing-category")) {
  for (const category of Object.keys(categoryImages)) {
    select.add(new Option(category, category));
  }
}

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");
document.addEventListener("click", function (event) {
  const open =
    menuButton.contains(event.target) && !navigation.classList.contains("open");
  navigation.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
});

function addListing(event) {
  event.preventDefault();
  const fields = new FormData(listingForm);
  const supplier = {
    id: Date.now(),
    name: fields.get("business").trim(),
    email: fields.get("email").trim(),
    city: fields.get("city").trim(),
    category: fields.get("category"),
    products: fields.get("products").trim(),
    minimum: fields.get("minimum").trim(),
  };
  if (saveList("listings", [supplier, ...listings])) {
    listingForm.reset();
    location.href = "suppliers.html";
  }
}

function prepareContact() {
  const id = Number(params.get("supplier"));
  const supplier = listings.concat(sampleSuppliers).find((item) => item.id === id);
  contactForm.hidden = !supplier;
  if (!supplier) {
    document.getElementById("contact-name").textContent = "";
    document.getElementById("contact-note").textContent = "Choose an available supplier from the directory.";
    return;
  }
  document.getElementById("contact-name").textContent = supplier.name;
  document.getElementById("contact-note").textContent = supplier.email
    ? supplier.email + " | Save a draft to send by email."
    : "Sample supplier. You can save a practice inquiry in this browser.";

  contactForm.onsubmit = function (event) {
    event.preventDefault();
    const message = document.getElementById("message");
    message.value = message.value.trim();
    if (!message.reportValidity()) return;
    const draft = { name: supplier.name, email: supplier.email, message: message.value };
    if (saveList("inquiries", [draft, ...inquiries])) {
      contactForm.reset();
      location.href = "inquiries.html";
    }
  };
}

function showInquiries() {
  const list = document.getElementById("inquiry-list");
  list.textContent = inquiries.length ? "" : "No inquiries yet.";
  for (const inquiry of inquiries) {
    const item = document.createElement("article");
    const heading = document.createElement("strong");
    heading.textContent = inquiry.name;
    const message = document.createElement("p");
    message.textContent = inquiry.message;
    item.append(heading, message);

    if (inquiry.email) {
      const email = document.createElement("a");
      email.href =
        "mailto:" +
        inquiry.email +
        "?subject=Wholesale%20inquiry&body=" +
        encodeURIComponent(inquiry.message);
      email.textContent = "Email " + inquiry.email;
      item.append(email);
    }

    const remove = document.createElement("button");
    remove.textContent = "Delete draft";
    remove.onclick = function () {
      inquiries.splice(inquiries.indexOf(inquiry), 1);
      saveList("inquiries", inquiries);
      showInquiries();
    };
    item.append(remove);
    list.append(item);
  }
}

window.addEventListener("pageshow", function (event) {
  listings = readList("listings");
  savedIds = readList("saved");
  inquiries = readList("inquiries");
  updateSavedCount();
  fillLocations();

  if (filterText) {
    if (!event.persisted) {
      filterText.value = params.get("q") || "";
      filterCity.value = params.get("city") || "";
      filterCategory.value = params.get("category") || "";
    }
    document.querySelector(".filters").oninput = showResults;
    showResults();
  } else {
    lucide.createIcons();
  }

  if (listingForm) listingForm.onsubmit = addListing;
  if (contactForm) prepareContact();
  if (document.getElementById("inquiry-list")) showInquiries();
});
