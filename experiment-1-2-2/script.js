const products = [
  { name: "iPhone", category: "mobile" },
  { name: "Samsung", category: "mobile" },
  { name: "MacBook", category: "laptop" },
  { name: "Dell", category: "laptop" }
];

const container = document.getElementById("products");
const filter = document.getElementById("filter");

function display(items) {
  container.innerHTML = "";
  items.forEach(p => {
    const div = document.createElement("div");
    div.textContent = p.name;
    container.appendChild(div);
  });
}

filter.addEventListener("change", () => {
  if (filter.value === "all") {
    display(products);
  } else {
    display(products.filter(p => p.category === filter.value));
  }
});

display(products);