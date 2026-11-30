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
    private double price;
    private String imageUrl;
    private String badge;
    private double rating;
    private String description;

    // naye fields (frontend ke liye)
    private double mrp;
    private String emoji;
    private int hue;

    public Product() {}

    public Product(String name, String category, double price, String imageUrl, String badge, double rating, String description) {
        this.name = name;
        this.category = category;
        this.price = price;
        this.imageUrl = imageUrl;
        this.badge = badge;
        this.rating = rating;
        this.description = description;
    }

    public Product(String name, String category, double price, double mrp, String emoji, int hue,
                   double rating, String badge, String description) {
        this.name = name;
        this.category = category;
        this.price = price;
        this.mrp = mrp;
        this.emoji = emoji;
        this.hue = hue;
        this.rating = rating;
        this.badge = badge;
        this.description = description;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getCategory() { return category; }
    public double getPrice() { return price; }
    public String getImageUrl() { return imageUrl; }
    public String getBadge() { return badge; }
    public double getRating() { return rating; }
    public String getDescription() { return description; }
    public double getMrp() { return mrp; }
    public String getEmoji() { return emoji; }
    public int getHue() { return hue; }
}