const sections = ["Барлығы", "Ыстық тағамдар", "Сусындар"];

const items = [
  {
    section: "Ыстық тағамдар",
    name: "Стейк Рибай",
    desc: "Сиыр еті, розмарин, соус • 300 г",
    price: "6 800 ₸",
    img: "https://placehold.co/180x180?text=Steak"
  },
  {
    section: "Ыстық тағамдар",
    name: "Лағман",
    desc: "Қолдан созылған кеспе, ет, көкөніс • 380 г",
    price: "2 300 ₸",
    img: "https://placehold.co/180x180?text=Lagman"
  },
  {
    section: "Сусындар",
    name: "Шай шәйнекпен",
    desc: "Қара немесе жасыл шай, лимон • 600 мл",
    price: "900 ₸",
    img: "https://placehold.co/180x180?text=Tea"
  }
];

let activeSection = "Барлығы";

const buttonsBox = document.getElementById("catButtons");
const listBox = document.getElementById("menuList");

function drawButtons() {
  buttonsBox.innerHTML = "";
  sections.forEach((sec) => {
    const btn = document.createElement("button");
    btn.className = "cat-btn" + (sec === activeSection ? " active" : "");
    btn.textContent = sec;
    btn.onclick = () => {
      activeSection = sec;
      drawButtons();
      drawMenu();
    };
    buttonsBox.appendChild(btn);
  });
}

function drawMenu() {
  listBox.innerHTML = "";
  const targetSections =
    activeSection === "Барлығы"
      ? sections.filter((s) => s !== "Барлығы")
      : [activeSection];

  targetSections.forEach((sec) => {
    const filtered = items.filter((i) => i.section === sec);
    if (!filtered.length) return;

    const h2 = document.createElement("h2");
    h2.className = "sec-title";
    h2.textContent = sec;
    listBox.appendChild(h2);

    filtered.forEach((food) => {
      const card = document.createElement("article");
      card.className = "item-card";
      card.innerHTML = `
        <img class="item-img" src="${food.img}" alt="${food.name}" />
        <div class="item-info">
          <div>
            <div class="item-name">${food.name}</div>
            <div class="item-desc">${food.desc}</div>
          </div>
          <div class="item-price">${food.price}</div>
        </div>
      `;
      listBox.appendChild(card);
    });
  });
}

drawButtons();
drawMenu();