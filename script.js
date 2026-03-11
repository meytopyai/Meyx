const carousel = document.getElementById("carousel");
const cards = Array.from(document.querySelectorAll(".category-card"));
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const caption = document.getElementById("carouselCaption");

let centerIndex = 2;

function updateCaption(card) {
  if (!caption || !card) return;
  const title = card.dataset.title || card.querySelector("h3")?.textContent || "Category";
  const desc = card.dataset.desc || card.querySelector("p")?.textContent || "";

  const titleEl = caption.querySelector("h4");
  const descEl = caption.querySelector("p");
  if (titleEl) titleEl.textContent = title;
  if (descEl) descEl.textContent = desc;
}

function assignStates() {
  if (!cards.length) return;

  cards.forEach((card, index) => {
    const total = cards.length;
    const leftIndex = (centerIndex - 1 + total) % total;
    const rightIndex = (centerIndex + 1) % total;

    card.classList.remove("is-center", "is-left", "is-right", "is-hidden");

    if (index === centerIndex) {
      card.classList.add("is-center");
      updateCaption(card);
    } else if (index === leftIndex) {
      card.classList.add("is-left");
    } else if (index === rightIndex) {
      card.classList.add("is-right");
    } else {
      card.classList.add("is-hidden");
    }
  });
}

function nextCard() {
  centerIndex = (centerIndex + 1) % cards.length;
  assignStates();
}

function prevCard() {
  centerIndex = (centerIndex - 1 + cards.length) % cards.length;
  assignStates();
}

if (nextBtn) nextBtn.addEventListener("click", nextCard);
if (prevBtn) prevBtn.addEventListener("click", prevCard);

cards.forEach((card, index) => {
  card.addEventListener("click", () => {
    centerIndex = index;
    assignStates();
  });

  card.addEventListener("mousemove", (event) => {
    if (!card.classList.contains("is-center")) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 8;
    const rotateX = (0.5 - y / rect.height) * 8;
    card.style.transform = `translateX(-50%) scale(1.08) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    assignStates();
  });
});

if (carousel) {
  let auto = setInterval(nextCard, 4200);
  carousel.addEventListener("mouseenter", () => clearInterval(auto));
  carousel.addEventListener("mouseleave", () => {
    auto = setInterval(nextCard, 4200);
  });
}

assignStates();