document.addEventListener("DOMContentLoaded", () => {
  // हर प्रोडक्ट के कीवर्ड के हिसाब से भरोसेमंद इमेज URLs
  const productImages = {
    "samsung": "https://unsplash.com",
    "oneplus": "https://unsplash.com",
    "redmi": "https://unsplash.com",
    "laptop": "https://unsplash.com",
    "hp": "https://unsplash.com",
    "airdopes": "https://unsplash.com",
    "boat": "https://unsplash.com",
    "headphone": "https://unsplash.com",
    "sony": "https://unsplash.com",
    "watch": "https://unsplash.com",
    "noise": "https://unsplash.com",
    "washing": "https://unsplash.com",
    "mixer": "https://unsplash.com",
    "iron": "https://unsplash.com",
    "chopper": "https://unsplash.com",
    "t-shirt": "https://unsplash.com",
    "shoes": "https://unsplash.com",
    "almonds": "https://unsplash.com",
    "surf": "https://unsplash.com"
  };

  const getMatchingImage = (title) => {
    const lower = title.toLowerCase();
    for (const key in productImages) {
      if (lower.includes(key)) return productImages[key];
    }
    return "https://placehold.co" + encodeURIComponent(title.slice(0, 15));
  };

  const fixBrokenImages = () => {
    document.querySelectorAll(".card, .product-card").forEach((card) => {
      const img = card.querySelector("img");
      const titleEl = card.querySelector("h3, h4, .product-title, .title");
      const title = titleEl ? titleEl.textContent.trim() : "JSR Mart";

      if (img) {
        const applyFallback = () => {
          img.onerror = null;
          img.src = getMatchingImage(title);
        };
        img.onerror = applyFallback;
        // यदि इमेज पहले ही फेल हो चुकी है
        if (img.complete && img.naturalWidth === 0) {
          applyFallback();
        }
      }
    });

    // बैनर और कैटेगरी की टूटी इमेजेज़ के लिए
    document.querySelectorAll("img").forEach((img) => {
      if (img.complete && img.naturalWidth === 0) {
        img.src = "https://placehold.co";
      }
    });
  };

  fixBrokenImages();
  setInterval(fixBrokenImages, 1000);
});