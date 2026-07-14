import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import User from "./models/User.js";

dotenv.config();

const sampleProducts = [
  {
    name: "Canvas Weekender Bag",
    description: "A durable canvas travel bag with leather trim, built for weekend trips.",
    price: 4500,
    category: "Bags",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    stock: 15,
  },
  {
    name: "Minimalist Analog Watch",
    description: "Clean-dial analog watch with a genuine leather strap.",
    price: 3200,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500",
    stock: 20,
  },
  {
    name: "Wireless Over-Ear Headphones",
    description: "Noise-isolating wireless headphones with 30-hour battery life.",
    price: 8900,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    stock: 10,
  },
  {
    name: "Ceramic Pour-Over Coffee Set",
    description: "Hand-glazed ceramic dripper and mug set for slow mornings.",
    price: 2600,
    category: "Home",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
    stock: 25,
  },
  {
    name: "Merino Wool Sweater",
    description: "Breathable merino wool sweater, machine washable.",
    price: 5200,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500",
    stock: 18,
  },
  {
    name: "Mechanical Keyboard",
    description: "Compact 75% mechanical keyboard with hot-swappable switches.",
    price: 12500,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
    stock: 8,
  },
];

const seed = async () => {
  await connectDB();
  await Product.deleteMany();
  await User.deleteMany({ email: "admin@meridian.com" });

  await Product.insertMany(sampleProducts);
  await User.create({
    name: "Admin",
    email: "admin@meridian.com",
    password: "admin123",
    role: "admin",
  });

  console.log("Seed complete: 6 products + 1 admin user (admin@meridian.com / admin123)");
  process.exit();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
