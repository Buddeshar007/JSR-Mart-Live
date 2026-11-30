package com.jsrmart.config;


import com.jsrmart.model.Product;
import com.jsrmart.model.User;
import com.jsrmart.repository.ProductRepository;
import com.jsrmart.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

/**
 * Server start hote hi database me 44 products + demo user daalta hai.
 * (H2 in-memory DB hai, isliye har restart par naya data banta hai.)
 */
@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner initDatabase(ProductRepository productRepo, UserRepository userRepo) {
        return args -> {
            if (productRepo.count() == 0) {
                productRepo.saveAll(List.of(
                    new Product("Nova X5 5G (8GB/128GB)", "Mobiles", 16199, 21999, "📱", 330, 4.4, "", "Nova X5 5G (8GB/128GB) - Mobiles, 26% off on JSR Mart."),
                    new Product("Spark Lite 4G (4GB/64GB)", "Mobiles", 6999, 9999, "📲", 200, 4.1, "", "Spark Lite 4G (4GB/64GB) - Mobiles, 30% off on JSR Mart."),
                    new Product("Orbit Pro Max 5G", "Mobiles", 34999, 44999, "📱", 270, 4.7, "TOP RATED", "Orbit Pro Max 5G - Mobiles, 22% off on JSR Mart."),
                    new Product("Fast Charger 45W Type-C", "Mobiles", 799, 1499, "🔌", 40, 4.2, "HOT", "Fast Charger 45W Type-C - Mobiles, 47% off on JSR Mart."),
                    new Product("AeroBook 14 (i5, 16GB, 512GB)", "Laptops & Audio", 37990, 52990, "💻", 220, 4.5, "TOP RATED", "AeroBook 14 (i5, 16GB, 512GB) - Laptops & Audio, 28% off on JSR Mart."),
                    new Product("BassBuds True Wireless", "Laptops & Audio", 1299, 3499, "🎧", 290, 4.3, "MEGA DEAL", "BassBuds True Wireless - Laptops & Audio, 63% off on JSR Mart."),
                    new Product("Studio Over-Ear Headphones", "Laptops & Audio", 2499, 5999, "🎧", 350, 4.4, "MEGA DEAL", "Studio Over-Ear Headphones - Laptops & Audio, 58% off on JSR Mart."),
                    new Product("Pocket Bluetooth Speaker", "Laptops & Audio", 999, 2499, "🔊", 160, 4, "MEGA DEAL", "Pocket Bluetooth Speaker - Laptops & Audio, 60% off on JSR Mart."),
                    new Product("Tab Air 10.4\" (4GB/64GB)", "Laptops & Audio", 15990, 21990, "📟", 190, 4.2, "", "Tab Air 10.4\" (4GB/64GB) - Laptops & Audio, 27% off on JSR Mart."),
                    new Product("Smart TV 32\" HD Ready", "Appliances", 8599, 14999, "📺", 210, 4.3, "", "Smart TV 32\" HD Ready - Appliances, 43% off on JSR Mart."),
                    new Product("Front Load Washer 7kg", "Appliances", 24990, 32990, "🧺", 180, 4.4, "", "Front Load Washer 7kg - Appliances, 24% off on JSR Mart."),
                    new Product("Mixer Grinder 750W", "Appliances", 2199, 4299, "🍹", 20, 4.2, "HOT", "Mixer Grinder 750W - Appliances, 49% off on JSR Mart."),
                    new Product("Air Fryer 4L Digital", "Appliances", 4499, 8999, "🍟", 30, 4.5, "HOT", "Air Fryer 4L Digital - Appliances, 50% off on JSR Mart."),
                    new Product("Ceiling Fan Smart BLDC", "Appliances", 2899, 4999, "🌀", 140, 4.1, "", "Ceiling Fan Smart BLDC - Appliances, 42% off on JSR Mart."),
                    new Product("High Protein Muesli 1kg", "Groceries", 349, 599, "🥣", 45, 4.2, "", "High Protein Muesli 1kg - Groceries, 42% off on JSR Mart."),
                    new Product("Cold Pressed Oil 1L", "Groceries", 289, 460, "🫒", 90, 4.3, "", "Cold Pressed Oil 1L - Groceries, 37% off on JSR Mart."),
                    new Product("Premium Almonds 500g", "Groceries", 399, 699, "🌰", 30, 4.5, "TOP RATED", "Premium Almonds 500g - Groceries, 43% off on JSR Mart."),
                    new Product("Fresh Fruits Box (2kg)", "Groceries", 249, 399, "🍎", 0, 4.4, "", "Fresh Fruits Box (2kg) - Groceries, 38% off on JSR Mart."),
                    new Product("Organic Basmati Rice 5kg", "Groceries", 549, 799, "🍚", 55, 4.3, "", "Organic Basmati Rice 5kg - Groceries, 31% off on JSR Mart."),
                    new Product("Men's Cotton Polo T-Shirt", "Fashion", 299, 999, "👕", 210, 4, "MEGA DEAL", "Men's Cotton Polo T-Shirt - Fashion, 70% off on JSR Mart."),
                    new Product("Women's Floral Kurti", "Fashion", 449, 1299, "👗", 320, 4.3, "MEGA DEAL", "Women's Floral Kurti - Fashion, 65% off on JSR Mart."),
                    new Product("Running Sneakers Unisex", "Fashion", 1199, 2999, "👟", 15, 4.4, "MEGA DEAL", "Running Sneakers Unisex - Fashion, 60% off on JSR Mart."),
                    new Product("Classic Sunglasses UV400", "Fashion", 349, 999, "🕶️", 250, 4.1, "MEGA DEAL", "Classic Sunglasses UV400 - Fashion, 65% off on JSR Mart."),
                    new Product("Microfiber Mop Set", "Home & Decor", 149, 399, "🧹", 195, 4, "MEGA DEAL", "Microfiber Mop Set - Home & Decor, 63% off on JSR Mart."),
                    new Product("Cozy Fleece Blanket", "Home & Decor", 599, 1499, "🛏️", 340, 4.3, "MEGA DEAL", "Cozy Fleece Blanket - Home & Decor, 60% off on JSR Mart."),
                    new Product("LED Table Lamp", "Home & Decor", 699, 1299, "💡", 50, 4.2, "HOT", "LED Table Lamp - Home & Decor, 46% off on JSR Mart."),
                    new Product("Indoor Plant Pot Set", "Home & Decor", 399, 799, "🪴", 130, 4.5, "HOT", "Indoor Plant Pot Set - Home & Decor, 50% off on JSR Mart."),
                    new Product("Detergent Powder 2kg", "Daily Needs", 349, 599, "🧼", 200, 4.3, "", "Detergent Powder 2kg - Daily Needs, 42% off on JSR Mart."),
                    new Product("Toothpaste Pack of 3", "Daily Needs", 149, 240, "🪥", 170, 4.2, "", "Toothpaste Pack of 3 - Daily Needs, 38% off on JSR Mart."),
                    new Product("Hand Wash Refill 750ml", "Daily Needs", 129, 220, "🧴", 150, 4.1, "", "Hand Wash Refill 750ml - Daily Needs, 41% off on JSR Mart."),
                    new Product("Tissue Roll Pack of 6", "Daily Needs", 199, 360, "🧻", 60, 4, "HOT", "Tissue Roll Pack of 6 - Daily Needs, 45% off on JSR Mart."),
                    new Product("Dishwash Gel 1L", "Daily Needs", 179, 299, "🍽️", 120, 4.2, "", "Dishwash Gel 1L - Daily Needs, 40% off on JSR Mart."),
                    new Product("Baby Diapers Pack of 40", "Daily Needs", 549, 899, "🍼", 310, 4.4, "", "Baby Diapers Pack of 40 - Daily Needs, 39% off on JSR Mart."),
                    new Product("Vitamin C Face Wash 100ml", "Beauty", 199, 399, "🧴", 40, 4.2, "HOT", "Vitamin C Face Wash 100ml - Beauty, 50% off on JSR Mart."),
                    new Product("Hydrating Moisturizer 200ml", "Beauty", 349, 699, "💧", 190, 4.3, "HOT", "Hydrating Moisturizer 200ml - Beauty, 50% off on JSR Mart."),
                    new Product("Eau de Parfum 100ml", "Beauty", 799, 1999, "🌸", 330, 4.4, "MEGA DEAL", "Eau de Parfum 100ml - Beauty, 60% off on JSR Mart."),
                    new Product("Hair Dryer 1600W", "Beauty", 899, 1999, "💨", 280, 4.1, "MEGA DEAL", "Hair Dryer 1600W - Beauty, 55% off on JSR Mart."),
                    new Product("Power Bank 10000mAh", "Laptops & Audio", 499, 2999, "🔋", 100, 4.2, "MEGA DEAL", "Power Bank 10000mAh - Laptops & Audio, 83% off on JSR Mart."),
                    new Product("Neckband Bluetooth Earphones", "Laptops & Audio", 649, 1499, "🎧", 260, 4.1, "MEGA DEAL", "Neckband Bluetooth Earphones - Laptops & Audio, 57% off on JSR Mart."),
                    new Product("Steam Iron 1200W", "Appliances", 899, 1799, "👔", 220, 4.2, "HOT", "Steam Iron 1200W - Appliances, 50% off on JSR Mart."),
                    new Product("Trolley Suitcase 24\"", "Home & Decor", 1999, 4999, "🧳", 20, 4.3, "MEGA DEAL", "Trolley Suitcase 24\" - Home & Decor, 60% off on JSR Mart."),
                    new Product("Kids Educational Toy Set", "Home & Decor", 299, 699, "🧸", 50, 4.4, "MEGA DEAL", "Kids Educational Toy Set - Home & Decor, 57% off on JSR Mart."),
                    new Product("Bike Helmet ISI", "Fashion", 699, 1499, "⛑️", 0, 4.2, "HOT", "Bike Helmet ISI - Fashion, 53% off on JSR Mart."),
                    new Product("Kids Cotton T-Shirt Set", "Fashion", 349, 899, "👕", 180, 4.3, "MEGA DEAL", "Kids Cotton T-Shirt Set - Fashion, 61% off on JSR Mart.")
                ));
            }
            if (userRepo.findByEmail("demo@jsrmart.com").isEmpty()) {
                userRepo.save(new User("JSR VIP User", "demo@jsrmart.com", "123456"));
            }
        };
    }
}
