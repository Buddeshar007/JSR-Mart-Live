document.addEventListener("DOMContentLoaded", () => {
  const imageMap = {
    "samsung": "https://unsplash.com",
    "oneplus": "https://unsplash.com",
    "redmi": "https://unsplash.com",
    "mobile": "https://unsplash.com",
    "laptop": "https://unsplash.com",
    "hp": "https://unsplash.com",
    "electronic": "https://unsplash.com",
    "airdopes": "https://unsplash.com",
    "boat": "https://unsplash.com",
    "headphone": "https://unsplash.com",
    "sony": "https://unsplash.com",
    "watch": "https://unsplash.com",
    "noise": "https://unsplash.com",
    "washing": "https://unsplash.com",
    "appliance": "https://unsplash.com",
    "mixer": "https://unsplash.com",
    "iron": "https://unsplash.com",
    "chopper": "https://unsplash.com",
    "home": "https://unsplash.com",
    "t-shirt": "https://unsplash.com",
    "fashion": "https://unsplash.com",
    "shoes": "https://unsplash.com",
    "almonds": "https://unsplash.com",
    "grocer": "https://unsplash.com",
    "surf": "https://unsplash.com"
  };

  const findImage = (text) => {
    const lower = (text || "").toLowerCase();
    for (const key in imageMap) {
      if (lower.includes(key)) return imageMap[key];
    }
    return "https://unsplash.com";
  };

  const fixAllImages = () => {
    document.querySelectorAll("img").forEach((img) => {
      const container = img.closest(".card, .product-card, div");
      const label = (img.alt || "") + " " + (container ? container.textContent : "");

      const replaceImg = () => {
        img.onerror = null;
        img.src = findImage(label);
        img.style.objectFit = "cover";
      };

      img.onerror = replaceImg;
      if (img.complete && img.naturalWidth === 0) {
        replaceImg();
      }
    });
  };

  fixAllImages();
  setInterval(fixAllImages, 1000);
});