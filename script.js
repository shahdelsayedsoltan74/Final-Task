const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const toggleExtraBtn = document.getElementById("toggleExtraBtn");
const recommendationsSection = document.getElementById("recommendationsSection");
const toggleThemeBtn = document.getElementById("toggleThemeBtn");

welcomeBtn.addEventListener("click", () => {
  welcomeMessage.textContent =
    "أهلاً بك في الصفحة البحثية! نتمنى لك قراءة ممتعة ومفيدة.";
  welcomeMessage.classList.add("visible");
});

toggleExtraBtn.addEventListener("click", () => {
  const isHidden = recommendationsSection.style.display === "none";
  recommendationsSection.style.display = isHidden ? "block" : "none";
});

toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("alt-theme");
});
