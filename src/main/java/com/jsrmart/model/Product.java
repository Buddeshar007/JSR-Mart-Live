package com.jsrmart.model;

import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String category;
    private String cat; // frontend ke liye - category ka duplicate
    private double price;
    private String imageUrl;
    private String img; // frontend ke liye - imageUrl ka duplicate
    private String badge;
    private double rating;
    private String description;

    // naye fields (frontend ke liye)
    private double mrp;
    private String emoji;
    private int hue;
    private int stock = 10; // ✅ NAYA - kitne piece hain

    public Product() {}

    public Product(String name, String category, double price, String imageUrl, String badge, double rating, String description) {
        this.name = name;
        this.category = category;
        this.cat = category;
        this.price = price;
        this.imageUrl = imageUrl;
        this.img = imageUrl;
        this.badge = badge;
        this.rating = rating;
        this.description = description;
    }

    public Product(String name, String category, double price, double mrp, String emoji, int hue,
                   double rating, String badge, String description) {
        this.name = name;
        this.category = category;
        this.cat = category;
        this.price = price;
        this.mrp = mrp;
        this.emoji = emoji;
        this.hue = hue;
        this.rating = rating;
        this.badge = badge;
        this.description = description;
    }

    // --- GETTERS ---
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getCategory() { return category; }
    public String getCat() { return cat; }
    public double getPrice() { return price; }
    public String getImageUrl() { return imageUrl; }
    public String getImg() { return img; }
    public String getBadge() { return badge; }
    public double getRating() { return rating; }
    public String getDescription() { return description; }
    public double getMrp() { return mrp; }
    public String getEmoji() { return emoji; }
    public int getHue() { return hue; }
    public int getStock() { return stock; }

    // --- SETTERS (Edit ke liye zaroori) ---
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setCategory(String category) { this.category = category; this.cat = category; }
    public void setCat(String cat) { this.cat = cat; if (this.category == null) this.category = cat; }
    public void setPrice(double price) { this.price = price; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; this.img = imageUrl; }
    public void setImg(String img) { this.img = img; if (this.imageUrl == null) this.imageUrl = img; }
    public void setBadge(String badge) { this.badge = badge; }
    public void setRating(double rating) { this.rating = rating; }
    public void setDescription(String description) { this.description = description; }
    public void setMrp(double mrp) { this.mrp = mrp; }
    public void setEmoji(String emoji) { this.emoji = emoji; }
    public void setHue(int hue) { this.hue = hue; }
    public void setStock(int stock) { this.stock = stock; }
}