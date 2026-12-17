
const surpriseBtn = document.getElementById("surpriseBtn");
const letter = document.getElementById("letter");

const loveBtn = document.getElementById("loveBtn");
const giftBtn = document.getElementById("giftBtn");
const gift = document.getElementById("gift");

// Open birthday letter
surpriseBtn.addEventListener("click", () => {
  letter.classList.toggle("hidden");

  surpriseBtn.innerText =
    letter.classList.contains("hidden")
      ? "Open Your Surprise 💌"
      : "Close Letter 💗";

  letter.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

// Love button
loveBtn.addEventListener("click", () => {
  createHearts(20);
  alert("Anushka, you are loved more than words can say! ❤️🥹");
});

// Gift surprise
giftBtn.addEventListener("click", () => {
  gift.classList.toggle("hidden");

  giftBtn.innerText =
    gift.classList.contains("hidden")
      ? "One More Surprise 🎁"
      : "Hide Surprise 💗";

  gift.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  createHearts(25);
});

// Floating hearts
function createHearts(amount = 1) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = ["❤️", "💗", "💕", "💖", "🧸"][
      Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
  }
}

// Automatic floating hearts
setInterval(() => {
  createHearts(1);
}, 700);
