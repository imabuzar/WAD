const features = [
  {
    num: 1,
    heading: "Build with natural language",
    desc: "Describe what you need and create a polished form without starting from scratch.",
  },
  {
    num: 2,
    heading: "Keep responses organized",
    desc: "Collect accurate information in one place and turn submissions into useful data.",
  },
  {
    num: 3,
    heading: "Adapt as you grow",
    desc: "Create workflows that are flexible enough to support changing business needs.",
  },
];

function generateFeatureCards() {
  const featuresGrid = document.querySelector(".features-grid");
  features.forEach((feature) => {
    const card = document.createElement("div");
    card.className = "feature-card";

    const span = document.createElement("span");
    span.className = "feature-number";
    span.textContent = String(feature.num).padStart(2, "0");

    const h3 = document.createElement("h3");
    h3.textContent = feature.heading;

    const p = document.createElement("p");
    p.textContent = feature.desc;

    card.append(span, h3, p);
    featuresGrid.append(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  generateFeatureCards();
});
