document.addEventListener("DOMContentLoaded", () => {
  const nameToId = {
    "Nova X5": 1, "Spark Lite": 2, "Orbit Pro Max": 3, "Fast Charger": 4,
    "AeroBook": 5, "BassBuds": 6, "Studio Over-Ear": 7, "Pocket Bluetooth": 8,
    "Tab Air": 9, "Smart TV": 10, "Front Load Washer": 11, "Mixer Grinder": 12,
    "Air Fryer": 13, "Ceiling Fan": 14, "High Protein Muesli": 15, "Cold Pressed Oil": 16,
    "Premium Almonds": 17, "Fresh Fruits Box": 18, "Organic Basmati Rice": 19, "Cotton Polo": 20,
    "Floral Kurti": 21, "Running Sneakers": 22, "Classic Sunglasses": 23, "Microfiber Mop": 24,
    "Fleece Blanket": 25, "LED Table Lamp": 26, "Indoor Plant Pot": 27, "Detergent Powder": 28,
    "Toothpaste": 29, "Hand Wash": 30, "Tissue Roll": 31, "Dishwash Gel": 32,
    "Baby Diapers": 33, "Vitamin C Face Wash": 34, "Hydrating Moisturizer": 35, "Eau de Parfum": 36,
    "Hair Dryer": 37, "Power Bank": 38, "Neckband": 39, "Steam Iron": 40,
    "Trolley Suitcase": 41, "Educational Toy": 42, "Bike Helmet": 43, "Kids Cotton T-Shirt": 44
  };

  // Hero tiles (Mobiles, Laptops, Appliances, Groceries, Fashion, Home)
  const heroIds = new Array(1, 5, 11, 18, 20, 27);
  document.querySelectorAll("#heroTiles img").forEach((img, idx) => {
    const id = heroIds.at(idx);
    if (id) img.src = `images/${id}.jpg`;
  });

  // Promo banners (Mobiles, Laptops, Appliances)
  const promoIds = new Array(3, 5, 13);
  document.querySelectorAll("#promoBanners img").forEach((img, idx) => {
    const id = promoIds.at(idx);
    if (id) img.src = `images/${id}.jpg`;
  });

  // Category Zone tiles
  const zoneIds = new Array(1, 5, 11, 18, 20, 27);
  document.querySelectorAll("#zoneSec img").forEach((img, idx) => {
    const id = zoneIds.at(idx);
    if (id) img.src = `images/${id}.jpg`;
  });

  // Match har product card ko uske exact product name se
  const matchProductImages = () => {
    document.querySelectorAll(".card").forEach(card => {
      const titleEl = card.querySelector("h4");
      const imgEl = card.querySelector("img");
      if (!titleEl || !imgEl) return;
      const title = titleEl.innerText;
      for (const [key, id] of Object.entries(nameToId)) {
        if (title.includes(key)) {
          imgEl.src = `images/${id}.jpg`;
          break;
        }
      }
    });
  };

  matchProductImages();
  setTimeout(matchProductImages, 600);
  setTimeout(matchProductImages, 1500);
});
