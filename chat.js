const chatSuppliers = document.getElementById("chat-suppliers");
const chatSelect = document.getElementById("chat-select");
const chatInput = document.getElementById("chat-input");
const messages = document.getElementById("messages");
const clearChat = document.getElementById("clear-chat");
let activeSupplier;
let chats = [];

function getReply(question) {
  const text = question.toLowerCase();
  if (text.includes("minimum") || text.includes("moq")) {
    return "Our minimum order is " + activeSupplier.minimum + ". How much do you need?";
  }
  if (text.includes("deliver") || text.includes("ship") || text.includes("location")) {
    return "We supply from " + activeSupplier.city + ". Which town would you like delivery to?";
  }
  if (text.includes("product") || text.includes("sell") || text.includes("stock")) {
    return "Our products include: " + activeSupplier.products + ".";
  }
  if (text.includes("price") || text.includes("cost") || text.includes("how much")) {
    return "Prices depend on the item and quantity. Which product are you interested in?";
  }
  if (text.includes("thank")) return "You're welcome!";
  return "Thanks for getting in touch! Would you like to know about our products, minimum order or delivery?";
}

function addMessage(text, sender, time) {
  const bubble = document.createElement("p");
  bubble.className = "message " + sender;
  bubble.textContent = text;
  if (time) {
    const stamp = document.createElement("small");
    stamp.textContent = time;
    bubble.append(stamp);
  }
  messages.append(bubble);
  messages.scrollTop = messages.scrollHeight;
}

function showConversation() {
  messages.replaceChildren();
  addMessage("Hello! Welcome to " + activeSupplier.name + ". How can we help?", "received");
  clearChat.disabled = true;
  for (const chat of chats) {
    if (chat.supplierId !== activeSupplier.id) continue;
    addMessage(chat.question, "sent", chat.time);
    addMessage(chat.reply, "received", chat.time);
    clearChat.disabled = false;
  }
}

function sendMessage(question) {
  question = question.trim();
  if (!question) return;
  const reply = getReply(question);
  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  chats.push({ supplierId: activeSupplier.id, question, reply, time });
  saveList("chats", chats);
  addMessage(question, "sent", time);
  addMessage(reply, "received", time);
  clearChat.disabled = false;
}

document.getElementById("chat-form").onsubmit = function (event) {
  event.preventDefault();
  sendMessage(chatInput.value);
  chatInput.value = "";
  chatInput.focus();
};

for (const button of document.querySelectorAll(".chat-prompts button")) {
  button.onclick = function () {
    sendMessage(button.textContent);
  };
}

clearChat.onclick = function () {
  if (!confirm("Clear your chat with " + activeSupplier.name + "?")) return;
  chats = chats.filter((chat) => chat.supplierId !== activeSupplier.id);
  saveList("chats", chats);
  showConversation();
};

document.getElementById("chat-search").oninput = function () {
  const search = this.value.trim().toLowerCase();
  let found = false;
  for (const link of chatSuppliers.children) {
    link.hidden = !link.textContent.toLowerCase().includes(search);
    if (!link.hidden) found = true;
  }
  document.getElementById("no-suppliers").hidden = found;
};

chatSelect.onchange = function () {
  location.href = "chat.html?supplier=" + this.value;
};

function loadChat() {
  chats = readList("chats");
  const suppliers = listings.concat(sampleSuppliers);
  let id = Number(params.get("supplier"));
  if (!id && chats.length) id = chats[chats.length - 1].supplierId;
  activeSupplier = suppliers.find((supplier) => supplier.id === id) || suppliers[0];

  chatSuppliers.replaceChildren();
  chatSelect.replaceChildren();
  const template = document.getElementById("chat-person");
  for (const supplier of suppliers) {
    const link = template.content.firstElementChild.cloneNode(true);
    link.href = "chat.html?supplier=" + supplier.id;
    link.querySelector("img").src = categoryImages[supplier.category];
    link.querySelector("strong").textContent = supplier.name;
    link.querySelector("small").textContent = supplier.city;
    if (supplier.id === activeSupplier.id) link.setAttribute("aria-current", "page");
    chatSuppliers.append(link);
    chatSelect.add(new Option(supplier.name, supplier.id));
  }

  chatSelect.value = activeSupplier.id;
  document.getElementById("chat-name").textContent = activeSupplier.name;
  document.getElementById("chat-city").textContent = activeSupplier.city;
  document.getElementById("chat-photo").src = categoryImages[activeSupplier.category];
  document.getElementById("chat-contact").href = "contact.html?supplier=" + activeSupplier.id;
  chatSuppliers.querySelector('[aria-current="page"]').scrollIntoView({ block: "nearest" });
  showConversation();
}

window.addEventListener("pageshow", loadChat);