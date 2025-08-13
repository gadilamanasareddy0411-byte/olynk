
const activities = {
  fun: [
    "Drop a quirky TikTok teaser for {product} to hype {audience}!",
    "Host a meme challenge for {audience} before {product} drops!",
    "Share behind-the-scenes bloopers of {product} on Instagram Stories.",
    "Run a fun Instagram poll about {product} with {audience}.",
    "Do a countdown sticker for {product} launch day targeting {audience}.",
    "Post a GIF reveal of {product} on Twitter for {audience}.",
    "Host a silly live Q&A about {product} for {audience}.",
    "Post a sneak peek reel showing just 10% of {product}.",
    "Share a funny customer reaction meme to {product}.",
    "Run a 'guess the feature' contest for {product}."
  ],
  minimal: [
    "Post a clean, minimalist product shot for {product} targeting {audience}.",
    "Share a monochrome teaser image of {product}.",
    "Post a text-only quote about {product}'s essence for {audience}.",
    "Use a flat lay photo of {product} with a simple background.",
    "Create a minimal Instagram Story featuring {product}.",
    "Send a subtle teaser email about {product} to {audience}.",
    "Use a muted color palette post to tease {product}.",
    "Release a clean countdown image for {product}.",
    "Post a short video panning over {product}.",
    "Show only the silhouette of {product} in a teaser."
  ],
  luxury: [
    "Share an elegant Instagram Story showcasing {product}'s premium vibe for {audience}.",
    "Release a cinematic teaser video for {product}.",
    "Post high-resolution close-ups of {product}.",
    "Highlight craftsmanship details of {product}.",
    "Send an exclusive VIP invite to preview {product} to {audience}.",
    "Collaborate with a luxury influencer for {product}.",
    "Create a slow-motion reveal of {product}.",
    "Show {product} in a luxury lifestyle setting.",
    "Tease limited edition packaging for {product}.",
    "Use black & gold theme posts for {product} launch."
  ],
  genz: [
    "Launch a meme-driven campaign for {product} to grab {audience}'s attention.",
    "Post trending TikTok dance using {product}.",
    "Start a viral challenge featuring {product}.",
    "Do an unboxing ASMR for {product}.",
    "Create a quick-cut, chaotic teaser video for {product}.",
    "Post funny reaction videos to {product} launch.",
    "Use slang-heavy captions for {product} aimed at {audience}.",
    "Collaborate with a GenZ influencer for {product}.",
    "Drop Instagram carousel with playful text & emojis for {product}.",
    "Make a POV-style TikTok featuring {product}."
  ]
};


let lastFormData = {};

// DOM elements
const form = document.getElementById("hypeForm");
const loading = document.getElementById("loading");
const calendarOutput = document.getElementById("calendarOutput");
const calendarGrid = document.getElementById("calendarGrid");
const regenerateBtn = document.getElementById("regenerateBtn");
const downloadBtn = document.getElementById("downloadBtn");
const shareTwitter = document.getElementById("shareTwitter");
const shareLinkedIn = document.getElementById("shareLinkedIn");

// Form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  // Get input values
  const productName = document.getElementById("productName").value.trim();
  const launchDate = new Date(document.getElementById("launchDate").value);
  const audience = document.getElementById("audience").value.trim();
  const brandVibe = document.getElementById("brandVibe").value;

  if (!productName || !launchDate || !brandVibe) {
    alert("Please fill all required fields.");
    return;
  }

  lastFormData = { productName, launchDate, audience, brandVibe };

  loading.classList.remove("hidden");
  calendarOutput.classList.add("hidden");

  setTimeout(() => {
    generateCalendar(productName, launchDate, audience, brandVibe);
    loading.classList.add("hidden");
    calendarOutput.classList.remove("hidden");
  }, 800);
});

// Generate calendar
function generateCalendar(product, date, audience, vibe) {
  calendarGrid.innerHTML = "";
  let activityList = [...activities[vibe]];
  shuffleArray(activityList);
  let selectedActivities = activityList.slice(0, 10);

  let dayIndex = 0;
  for (let i = -7; i <= 2; i++) {
    let dayDate = new Date(date);
    dayDate.setDate(dayDate.getDate() + i);

    let activity = selectedActivities[dayIndex]
      .replace("{product}", product)
      .replace("{audience}", audience || "your audience");

    const card = document.createElement("div");
    card.className =
      "p-4 bg-white border rounded-lg shadow hover:shadow-lg transition transform hover:scale-105";

    const dayLabel = document.createElement("h3");
    dayLabel.className = "font-bold text-lg text-[#3B92F6]";
    dayLabel.textContent = `Day ${i >= 0 ? "+" + i : i} (${dayDate.toDateString()})`;

    const activityText = document.createElement("p");
    activityText.className = "mt-2 text-sm";
    activityText.textContent = activity;

    card.appendChild(dayLabel);
    card.appendChild(activityText);
    calendarGrid.appendChild(card);

    dayIndex++;
  }
}

// Shuffle array
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Regenerate button
regenerateBtn.addEventListener("click", () => {
  if (lastFormData.productName) {
    generateCalendar(
      lastFormData.productName,
      lastFormData.launchDate,
      lastFormData.audience,
      lastFormData.brandVibe
    );
  }
});

// Download as PDF
downloadBtn.addEventListener("click", () => {
  const element = document.getElementById("calendarOutput");
  const opt = {
    margin: 0.5,
    filename: `campaign-calendar-${Date.now()}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
  };
  html2pdf().set(opt).from(element).save();
});

// Share on Twitter
shareTwitter.addEventListener("click", () => {
  const text = encodeURIComponent(`Check out my 10-day marketing campaign plan! 🚀`);
  const url = encodeURIComponent(window.location.href);
  window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
});

// Share on LinkedIn
shareLinkedIn.addEventListener("click", () => {
  const url = encodeURIComponent(window.location.href);
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank");
});
