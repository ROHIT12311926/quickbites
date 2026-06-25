import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Restaurant from "../models/Restaurant.js";
import FoodItem from "../models/FoodItem.js";
import Review from "../models/Review.js";
import Order from "../models/Order.js";
import GroupCart from "../models/GroupCart.js";

dotenv.config();

const run = async () => {
  await connectDB();

  console.log("Clearing old data...");
  await Promise.all([
    User.deleteMany(),
    Restaurant.deleteMany(),
    FoodItem.deleteMany(),
    Review.deleteMany(),
    Order.deleteMany(),
    GroupCart.deleteMany(),
  ]);

  console.log("Creating users...");
  const admin = await User.create({
    name: "Admin User",
    email: "admin@zomato.com",
    password: "admin123",
    role: "admin",
  });

  const owner1 = await User.create({
    name: "Raj Kapoor",
    email: "owner1@zomato.com",
    password: "owner123",
    role: "owner",
    phone: "9876543210",
  });

  const owner2 = await User.create({
    name: "Priya Sharma",
    email: "owner2@zomato.com",
    password: "owner123",
    role: "owner",
    phone: "9876500000",
  });

  const user1 = await User.create({
    name: "Amit Verma",
    email: "user1@zomato.com",
    password: "user123",
    role: "user",
    phone: "9000000001",
    address: "123 MG Road, Pune",
    preferences: { cuisines: ["North Indian", "Italian"], budgetLevel: "medium" },
  });

  const user2 = await User.create({
    name: "Sneha Patil",
    email: "user2@zomato.com",
    password: "user123",
    role: "user",
    phone: "9000000002",
    address: "45 FC Road, Pune",
    preferences: { cuisines: ["South Indian", "Chinese"], budgetLevel: "low" },
  });

  console.log("Creating restaurants...");

  const restaurantData = [
    {
      owner: owner1._id, name: "Spice Symphony",
      description: "Authentic North Indian cuisine with a modern twist.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
      cuisines: ["North Indian", "Mughlai"], categories: ["Fine Dine", "Family"],
      address: "12 Camp Area", city: "Pune", priceRange: "mid", avgCostForTwo: 600,
      rating: 4.3, numReviews: 2, deliveryTimeMinutes: 30,
    },
    {
      owner: owner1._id, name: "Green Bowl Cafe",
      description: "Healthy salads, smoothies, and protein bowls.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      cuisines: ["Healthy", "Continental"], categories: ["Cafe", "Healthy"],
      address: "5 Koregaon Park", city: "Pune", priceRange: "mid", avgCostForTwo: 450,
      rating: 4.6, numReviews: 1, deliveryTimeMinutes: 20,
    },
    {
      owner: owner2._id, name: "Dragon Wok",
      description: "Fast Chinese & Indo-Chinese favorites.",
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246",
      cuisines: ["Chinese", "Indo-Chinese"], categories: ["Fast Food"],
      address: "8 Aundh Road", city: "Pune", priceRange: "budget", avgCostForTwo: 300,
      rating: 4.1, numReviews: 1, deliveryTimeMinutes: 25,
    },
    {
      owner: owner2._id, name: "Midnight Munchies",
      description: "Late night cravings sorted — burgers, fries, shakes.",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      cuisines: ["Fast Food", "American"], categories: ["Late Night", "Fast Food"],
      address: "20 Viman Nagar", city: "Pune", priceRange: "budget", avgCostForTwo: 350,
      rating: 4.0, numReviews: 0, deliveryTimeMinutes: 28, closingTime: "03:00",
    },
    {
      owner: owner1._id, name: "Pizza Bella",
      description: "Wood-fired pizzas and Italian classics.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      cuisines: ["Italian", "Pizza"], categories: ["Fine Dine", "Family"],
      address: "3 Boat Club Road", city: "Pune", priceRange: "mid", avgCostForTwo: 700,
      rating: 4.5, numReviews: 0, deliveryTimeMinutes: 35,
    },
    {
      owner: owner2._id, name: "Sushi Sutra",
      description: "Fresh sushi rolls and Japanese comfort food.",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c",
      cuisines: ["Japanese", "Asian"], categories: ["Fine Dine"],
      address: "9 Bandra West", city: "Mumbai", priceRange: "premium", avgCostForTwo: 1200,
      rating: 4.7, numReviews: 0, deliveryTimeMinutes: 40,
    },
    {
      owner: owner1._id, name: "Taco Fiesta",
      description: "Street-style Mexican tacos, burritos & bowls.",
      image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47",
      cuisines: ["Mexican"], categories: ["Fast Food", "Casual"],
      address: "14 Linking Road", city: "Mumbai", priceRange: "budget", avgCostForTwo: 350,
      rating: 4.2, numReviews: 0, deliveryTimeMinutes: 25,
    },
    {
      owner: owner2._id, name: "Saffron & Spice",
      description: "South Indian classics — dosas, idlis, and more.",
      image: "https://images.unsplash.com/photo-1630383249896-24c5ccc6358c",
      cuisines: ["South Indian"], categories: ["Family", "Cafe"],
      address: "22 Jayanagar", city: "Bengaluru", priceRange: "budget", avgCostForTwo: 280,
      rating: 4.4, numReviews: 0, deliveryTimeMinutes: 22,
    },
    {
      owner: owner1._id, name: "The Burger Lab",
      description: "Gourmet burgers and crispy sides.",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add",
      cuisines: ["American", "Fast Food"], categories: ["Fast Food", "Late Night"],
      address: "5 Indiranagar", city: "Bengaluru", priceRange: "mid", avgCostForTwo: 500,
      rating: 4.3, numReviews: 0, deliveryTimeMinutes: 27, closingTime: "02:00",
    },
    {
      owner: owner2._id, name: "Café Mocha",
      description: "Coffee, pastries, and all-day breakfast.",
      image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8",
      cuisines: ["Cafe", "Continental"], categories: ["Cafe", "Breakfast"],
      address: "18 Park Street", city: "Kolkata", priceRange: "mid", avgCostForTwo: 400,
      rating: 4.5, numReviews: 0, deliveryTimeMinutes: 18,
    },
    {
      owner: owner1._id, name: "Macro Kitchen",
      description: "High-protein meals built for gym goers — eggs, chicken, and clean carbs.",
      image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435",
      cuisines: ["Healthy", "Protein"], categories: ["Gym Food", "Healthy"],
      address: "10 Hinjewadi Phase 1", city: "Pune", priceRange: "mid", avgCostForTwo: 420,
      rating: 4.6, numReviews: 0, deliveryTimeMinutes: 25,
    },
    {
      owner: owner2._id, name: "Chill & Brew",
      description: "Mocktails, cold coffee, and frozen refreshers for hot days.",
      image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a",
      cuisines: ["Beverages", "Cafe"], categories: ["Cafe", "Drinks"],
      address: "27 MG Road", city: "Bengaluru", priceRange: "mid", avgCostForTwo: 300,
      rating: 4.4, numReviews: 0, deliveryTimeMinutes: 20,
    },
    {
      owner: owner1._id, name: "The Study Table",
      description: "Quiet-hour snacks — nut bowls, ice creams, and comforting paneer classics.",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
      cuisines: ["North Indian", "Desserts"], categories: ["Cafe", "Snacks"],
      address: "6 Baner Road", city: "Pune", priceRange: "mid", avgCostForTwo: 380,
      rating: 4.5, numReviews: 0, deliveryTimeMinutes: 24,
    },
    {
      owner: owner2._id, name: "Punjabi Tadka",
      description: "Rustic Punjabi dhaba-style curries and tandoori classics.",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0",
      cuisines: ["North Indian", "Punjabi"], categories: ["Family", "Fine Dine"],
      address: "31 Sector 17", city: "Chandigarh", priceRange: "mid", avgCostForTwo: 550,
      rating: 4.3, numReviews: 0, deliveryTimeMinutes: 32,
    },
    {
      owner: owner1._id, name: "Kerala Spice House",
      description: "Coastal Kerala flavors — coconut curries, seafood, and appams.",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
      cuisines: ["South Indian", "Kerala"], categories: ["Family", "Fine Dine"],
      address: "14 MG Road", city: "Kochi", priceRange: "mid", avgCostForTwo: 480,
      rating: 4.4, numReviews: 0, deliveryTimeMinutes: 30,
    },
  ];

  const createdRestaurants = await Restaurant.insertMany(restaurantData);
  const [r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13, r14, r15] = createdRestaurants;

  console.log("Creating food items...");
  const foodItems = [
    // Spice Symphony - North Indian
    { restaurant: r1._id, name: "Butter Chicken", description: "Creamy tomato gravy with tender chicken",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
      price: 320, isVeg: false, category: "Main Course", cuisine: "North Indian",
      moodTags: ["happy"], calories: 650, healthScore: 35, macros: { protein: 32, carbs: 20, fat: 40 },
      weatherTags: ["cold", "any"], rating: 4.5, numReviews: 10 },
    { restaurant: r1._id, name: "Paneer Tikka", description: "Smoky grilled cottage cheese skewers",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
      price: 280, isVeg: true, category: "Starter", cuisine: "North Indian",
      moodTags: ["happy", "study"], calories: 380, healthScore: 60, macros: { protein: 22, carbs: 12, fat: 24 },
      weatherTags: ["any"], rating: 4.4, numReviews: 8 },
    { restaurant: r1._id, name: "Dal Makhani", description: "Slow cooked black lentils in butter",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d",
      price: 220, isVeg: true, category: "Main Course", cuisine: "North Indian",
      moodTags: ["happy", "study"], calories: 420, healthScore: 50, macros: { protein: 14, carbs: 38, fat: 22 },
      weatherTags: ["cold", "any"], rating: 4.3, numReviews: 6 },
    { restaurant: r1._id, name: "Garlic Naan", description: "Tandoor-baked flatbread with garlic butter",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
      price: 60, isVeg: true, category: "Bread", cuisine: "North Indian",
      moodTags: ["happy"], calories: 280, healthScore: 45, macros: { protein: 6, carbs: 45, fat: 8 },
      weatherTags: ["any"], rating: 4.6, numReviews: 5 },

    // Green Bowl Cafe - healthy / gym mode
    { restaurant: r2._id, name: "Grilled Chicken Protein Bowl", description: "Quinoa, grilled chicken, greens",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      price: 350, isVeg: false, category: "Main Course", cuisine: "Healthy",
      moodTags: ["gym"], calories: 410, healthScore: 88, macros: { protein: 42, carbs: 30, fat: 10 },
      weatherTags: ["any"], rating: 4.7, numReviews: 14 },
    { restaurant: r2._id, name: "Vegan Buddha Bowl", description: "Chickpeas, avocado, kale, tahini",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
      price: 300, isVeg: true, category: "Main Course", cuisine: "Healthy",
      moodTags: ["gym", "study"], calories: 380, healthScore: 90, macros: { protein: 18, carbs: 45, fat: 14 },
      weatherTags: ["hot", "any"], rating: 4.6, numReviews: 9 },
    { restaurant: r2._id, name: "Mango Smoothie", description: "Fresh mango blended with yogurt",
      image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625",
      price: 150, isVeg: true, category: "Beverage", cuisine: "Healthy",
      moodTags: ["happy", "gym"], calories: 220, healthScore: 70, macros: { protein: 6, carbs: 40, fat: 4 },
      weatherTags: ["hot"], rating: 4.5, numReviews: 5 },
    { restaurant: r2._id, name: "Avocado Toast", description: "Sourdough, smashed avocado, chili flakes",
      image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d",
      price: 240, isVeg: true, category: "Breakfast", cuisine: "Healthy",
      moodTags: ["study", "gym"], calories: 310, healthScore: 80, macros: { protein: 9, carbs: 32, fat: 18 },
      weatherTags: ["any"], rating: 4.4, numReviews: 7 },

    // Dragon Wok - Chinese
    { restaurant: r3._id, name: "Veg Hakka Noodles", description: "Wok-tossed noodles with veggies",
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246",
      price: 180, isVeg: true, category: "Main Course", cuisine: "Chinese",
      moodTags: ["study", "happy"], calories: 480, healthScore: 45, macros: { protein: 10, carbs: 65, fat: 16 },
      weatherTags: ["any"], rating: 4.2, numReviews: 11 },
    { restaurant: r3._id, name: "Chilli Paneer", description: "Spicy Indo-Chinese paneer stir fry",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
      price: 220, isVeg: true, category: "Starter", cuisine: "Chinese",
      moodTags: ["happy", "late_night"], calories: 410, healthScore: 40, macros: { protein: 16, carbs: 24, fat: 26 },
      weatherTags: ["any"], rating: 4.1, numReviews: 7 },
    { restaurant: r3._id, name: "Manchurian Soup", description: "Light spicy veggie soup",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554",
      price: 120, isVeg: true, category: "Starter", cuisine: "Chinese",
      moodTags: ["study"], calories: 150, healthScore: 75, macros: { protein: 5, carbs: 20, fat: 4 },
      weatherTags: ["cold", "rainy"], rating: 4.0, numReviews: 4 },
    { restaurant: r3._id, name: "Schezwan Fried Rice", description: "Spicy fried rice with schezwan sauce",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
      price: 200, isVeg: true, category: "Main Course", cuisine: "Chinese",
      moodTags: ["happy", "late_night"], calories: 460, healthScore: 42, macros: { protein: 9, carbs: 70, fat: 14 },
      weatherTags: ["any"], rating: 4.1, numReviews: 6 },

    // Midnight Munchies - late night
    { restaurant: r4._id, name: "Classic Cheese Burger", description: "Juicy patty with melted cheese",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      price: 200, isVeg: false, category: "Main Course", cuisine: "Fast Food",
      moodTags: ["late_night", "happy"], calories: 700, healthScore: 25, macros: { protein: 28, carbs: 45, fat: 38 },
      weatherTags: ["any"], rating: 4.2, numReviews: 13 },
    { restaurant: r4._id, name: "Loaded Fries", description: "Crispy fries with cheese & jalapenos",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877",
      price: 160, isVeg: true, category: "Starter", cuisine: "Fast Food",
      moodTags: ["late_night"], calories: 550, healthScore: 20, macros: { protein: 8, carbs: 60, fat: 28 },
      weatherTags: ["any"], rating: 4.0, numReviews: 9 },
    { restaurant: r4._id, name: "Chocolate Shake", description: "Thick chocolate milkshake",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699",
      price: 140, isVeg: true, category: "Beverage", cuisine: "Fast Food",
      moodTags: ["late_night", "happy"], calories: 480, healthScore: 22, macros: { protein: 7, carbs: 60, fat: 18 },
      weatherTags: ["hot", "any"], rating: 4.3, numReviews: 6 },
    { restaurant: r4._id, name: "Spicy Chicken Wings", description: "Crispy wings tossed in hot sauce",
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2",
      price: 280, isVeg: false, category: "Starter", cuisine: "Fast Food",
      moodTags: ["late_night"], calories: 620, healthScore: 28, macros: { protein: 34, carbs: 18, fat: 40 },
      weatherTags: ["any"], rating: 4.4, numReviews: 8 },

    // Pizza Bella - Italian
    { restaurant: r5._id, name: "Margherita Pizza", description: "Classic tomato, mozzarella, basil",
      image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca",
      price: 380, isVeg: true, category: "Main Course", cuisine: "Italian",
      moodTags: ["happy", "study"], calories: 560, healthScore: 48, macros: { protein: 20, carbs: 60, fat: 22 },
      weatherTags: ["any"], rating: 4.5, numReviews: 0 },
    { restaurant: r5._id, name: "Pepperoni Pizza", description: "Loaded with spicy pepperoni",
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e",
      price: 450, isVeg: false, category: "Main Course", cuisine: "Italian",
      moodTags: ["happy", "late_night"], calories: 680, healthScore: 32, macros: { protein: 26, carbs: 58, fat: 32 },
      weatherTags: ["any"], rating: 4.6, numReviews: 0 },
    { restaurant: r5._id, name: "Creamy Alfredo Pasta", description: "Fettuccine in rich parmesan sauce",
      image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a",
      price: 340, isVeg: true, category: "Main Course", cuisine: "Italian",
      moodTags: ["happy"], calories: 590, healthScore: 38, macros: { protein: 16, carbs: 55, fat: 28 },
      weatherTags: ["cold", "any"], rating: 4.3, numReviews: 0 },
    { restaurant: r5._id, name: "Tiramisu", description: "Coffee-soaked layers with mascarpone",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9",
      price: 220, isVeg: true, category: "Dessert", cuisine: "Italian",
      moodTags: ["happy"], calories: 420, healthScore: 25, macros: { protein: 6, carbs: 38, fat: 24 },
      weatherTags: ["any"], rating: 4.7, numReviews: 0 },

    // Sushi Sutra - Japanese
    { restaurant: r6._id, name: "Salmon Nigiri Set", description: "8 pieces of fresh salmon nigiri",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c",
      price: 650, isVeg: false, category: "Main Course", cuisine: "Japanese",
      moodTags: ["happy", "gym"], calories: 320, healthScore: 78, macros: { protein: 28, carbs: 38, fat: 8 },
      weatherTags: ["any"], rating: 4.8, numReviews: 0 },
    { restaurant: r6._id, name: "California Roll", description: "Crab, avocado, cucumber roll",
      image: "https://images.unsplash.com/photo-1553621042-f6e147245754",
      price: 420, isVeg: false, category: "Main Course", cuisine: "Japanese",
      moodTags: ["happy", "study"], calories: 280, healthScore: 72, macros: { protein: 14, carbs: 42, fat: 6 },
      weatherTags: ["any"], rating: 4.6, numReviews: 0 },
    { restaurant: r6._id, name: "Miso Soup", description: "Traditional fermented soybean soup",
      image: "https://images.unsplash.com/photo-1606502281104-1d0e3ce2c684",
      price: 150, isVeg: true, category: "Starter", cuisine: "Japanese",
      moodTags: ["study"], calories: 90, healthScore: 85, macros: { protein: 6, carbs: 8, fat: 3 },
      weatherTags: ["cold", "rainy"], rating: 4.4, numReviews: 0 },

    // Taco Fiesta - Mexican
    { restaurant: r7._id, name: "Chicken Tacos (3pc)", description: "Grilled chicken, salsa, lime",
      image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b",
      price: 250, isVeg: false, category: "Main Course", cuisine: "Mexican",
      moodTags: ["happy", "late_night"], calories: 480, healthScore: 55, macros: { protein: 26, carbs: 42, fat: 18 },
      weatherTags: ["any"], rating: 4.3, numReviews: 0 },
    { restaurant: r7._id, name: "Veg Burrito Bowl", description: "Rice, beans, corn, guac, salsa",
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f",
      price: 280, isVeg: true, category: "Main Course", cuisine: "Mexican",
      moodTags: ["gym", "study"], calories: 420, healthScore: 70, macros: { protein: 14, carbs: 60, fat: 12 },
      weatherTags: ["any"], rating: 4.2, numReviews: 0 },
    { restaurant: r7._id, name: "Nachos Supreme", description: "Loaded nachos with cheese & jalapenos",
      image: "https://images.unsplash.com/photo-1582169296194-e4d644c48063",
      price: 220, isVeg: true, category: "Starter", cuisine: "Mexican",
      moodTags: ["happy", "late_night"], calories: 580, healthScore: 30, macros: { protein: 12, carbs: 55, fat: 32 },
      weatherTags: ["any"], rating: 4.1, numReviews: 0 },

    // Saffron & Spice - South Indian
    { restaurant: r8._id, name: "Masala Dosa", description: "Crispy rice crepe with spiced potato filling",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976",
      price: 130, isVeg: true, category: "Breakfast", cuisine: "South Indian",
      moodTags: ["happy", "study"], calories: 350, healthScore: 60, macros: { protein: 8, carbs: 55, fat: 12 },
      weatherTags: ["any"], rating: 4.5, numReviews: 0 },
    { restaurant: r8._id, name: "Idli Sambar (4pc)", description: "Steamed rice cakes with lentil soup",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc",
      price: 100, isVeg: true, category: "Breakfast", cuisine: "South Indian",
      moodTags: ["study", "gym"], calories: 220, healthScore: 82, macros: { protein: 10, carbs: 40, fat: 3 },
      weatherTags: ["any"], rating: 4.6, numReviews: 0 },
    { restaurant: r8._id, name: "Filter Coffee", description: "Strong South Indian filter coffee",
      image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf",
      price: 50, isVeg: true, category: "Beverage", cuisine: "South Indian",
      moodTags: ["study", "happy"], calories: 90, healthScore: 60, macros: { protein: 2, carbs: 12, fat: 3 },
      weatherTags: ["cold", "any"], rating: 4.7, numReviews: 0 },

    // The Burger Lab - American
    { restaurant: r9._id, name: "Double Smash Burger", description: "Double patty, caramelized onions",
      image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b",
      price: 320, isVeg: false, category: "Main Course", cuisine: "American",
      moodTags: ["happy", "late_night"], calories: 780, healthScore: 22, macros: { protein: 36, carbs: 42, fat: 46 },
      weatherTags: ["any"], rating: 4.5, numReviews: 0 },
    { restaurant: r9._id, name: "Crispy Chicken Burger", description: "Fried chicken, slaw, spicy mayo",
      image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086",
      price: 280, isVeg: false, category: "Main Course", cuisine: "American",
      moodTags: ["happy", "late_night"], calories: 650, healthScore: 30, macros: { protein: 30, carbs: 48, fat: 32 },
      weatherTags: ["any"], rating: 4.3, numReviews: 0 },
    { restaurant: r9._id, name: "Onion Rings", description: "Crispy battered onion rings",
      image: "https://images.unsplash.com/photo-1639024471283-03518883512d",
      price: 130, isVeg: true, category: "Starter", cuisine: "American",
      moodTags: ["late_night"], calories: 420, healthScore: 25, macros: { protein: 5, carbs: 48, fat: 22 },
      weatherTags: ["any"], rating: 4.0, numReviews: 0 },

    // Café Mocha - Cafe/Continental
    { restaurant: r10._id, name: "Cappuccino", description: "Espresso with steamed milk foam",
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d",
      price: 180, isVeg: true, category: "Beverage", cuisine: "Cafe",
      moodTags: ["study", "happy"], calories: 120, healthScore: 65, macros: { protein: 5, carbs: 10, fat: 6 },
      weatherTags: ["cold", "any"], rating: 4.5, numReviews: 0 },
    { restaurant: r10._id, name: "Blueberry Pancakes", description: "Fluffy pancakes with maple syrup",
      image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93",
      price: 260, isVeg: true, category: "Breakfast", cuisine: "Continental",
      moodTags: ["happy", "study"], calories: 480, healthScore: 42, macros: { protein: 10, carbs: 70, fat: 16 },
      weatherTags: ["any"], rating: 4.4, numReviews: 0 },
    { restaurant: r10._id, name: "Club Sandwich", description: "Triple-decker with chicken & veggies",
      image: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821",
      price: 230, isVeg: false, category: "Main Course", cuisine: "Continental",
      moodTags: ["study", "happy"], calories: 410, healthScore: 58, macros: { protein: 22, carbs: 38, fat: 18 },
      weatherTags: ["any"], rating: 4.3, numReviews: 0 },

    // Macro Kitchen - gym mood: egg & chicken dishes
    { restaurant: r11._id, name: "Egg White Omelette", description: "6 egg whites, spinach, and herbs",
      image: "https://images.unsplash.com/photo-1510693206972-df098062cb71",
      price: 220, isVeg: false, category: "Main Course", cuisine: "Protein",
      moodTags: ["gym"], calories: 280, healthScore: 92, macros: { protein: 30, carbs: 4, fat: 8 },
      weatherTags: ["any"], rating: 4.7, numReviews: 0 },
    { restaurant: r11._id, name: "Grilled Chicken Breast Meal", description: "250g grilled chicken, rice, broccoli",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
      price: 380, isVeg: false, category: "Main Course", cuisine: "Protein",
      moodTags: ["gym"], calories: 520, healthScore: 90, macros: { protein: 52, carbs: 40, fat: 12 },
      weatherTags: ["any"], rating: 4.8, numReviews: 0 },
    { restaurant: r11._id, name: "Boiled Egg Protein Bowl", description: "4 boiled eggs, sweet potato, greens",
      image: "https://images.unsplash.com/photo-1582169296194-e4d644c48063",
      price: 260, isVeg: false, category: "Main Course", cuisine: "Protein",
      moodTags: ["gym"], calories: 400, healthScore: 88, macros: { protein: 28, carbs: 35, fat: 14 },
      weatherTags: ["any"], rating: 4.6, numReviews: 0 },
    { restaurant: r11._id, name: "Chicken & Egg Power Wrap", description: "Shredded chicken, fried egg, whole-wheat wrap",
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f",
      price: 300, isVeg: false, category: "Main Course", cuisine: "Protein",
      moodTags: ["gym"], calories: 480, healthScore: 85, macros: { protein: 38, carbs: 32, fat: 16 },
      weatherTags: ["any"], rating: 4.7, numReviews: 0 },
    { restaurant: r11._id, name: "Peri Peri Egg Bhurji", description: "Spicy scrambled eggs, peri peri masala",
      image: "https://images.unsplash.com/photo-1607103058027-4c5d36ee3f9c",
      price: 190, isVeg: false, category: "Starter", cuisine: "Protein",
      moodTags: ["gym", "happy"], calories: 320, healthScore: 80, macros: { protein: 24, carbs: 8, fat: 20 },
      weatherTags: ["any"], rating: 4.5, numReviews: 0 },

    // Chill & Brew - very_hot weather mood: cocktails (mocktails) & cold coffee
    { restaurant: r12._id, name: "Virgin Mojito", description: "Mint, lime, and soda mocktail — zero alcohol",
      image: "https://images.unsplash.com/photo-1546171753-97d7676e4602",
      price: 180, isVeg: true, category: "Beverage", cuisine: "Beverages",
      moodTags: ["happy"], calories: 110, healthScore: 65, macros: { protein: 0, carbs: 28, fat: 0 },
      weatherTags: ["very_hot", "hot"], rating: 4.5, numReviews: 0 },
    { restaurant: r12._id, name: "Tropical Sunset Mocktail", description: "Mango, passion fruit, and orange blend",
      image: "https://images.unsplash.com/photo-1546171753-97d7676e4602",
      price: 220, isVeg: true, category: "Beverage", cuisine: "Beverages",
      moodTags: ["happy"], calories: 160, healthScore: 55, macros: { protein: 1, carbs: 38, fat: 0 },
      weatherTags: ["very_hot", "hot"], rating: 4.4, numReviews: 0 },
    { restaurant: r12._id, name: "Iced Cold Coffee", description: "Chilled espresso with milk and ice",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735",
      price: 160, isVeg: true, category: "Beverage", cuisine: "Beverages",
      moodTags: ["study", "happy"], calories: 190, healthScore: 60, macros: { protein: 4, carbs: 26, fat: 7 },
      weatherTags: ["very_hot", "hot"], rating: 4.6, numReviews: 0 },
    { restaurant: r12._id, name: "Frappe Supreme", description: "Blended cold coffee with whipped cream",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735",
      price: 240, isVeg: true, category: "Beverage", cuisine: "Beverages",
      moodTags: ["happy", "study"], calories: 320, healthScore: 35, macros: { protein: 5, carbs: 42, fat: 14 },
      weatherTags: ["very_hot", "hot"], rating: 4.5, numReviews: 0 },
    { restaurant: r12._id, name: "Watermelon Cooler Mocktail", description: "Fresh watermelon, mint, lime",
      image: "https://images.unsplash.com/photo-1546171753-97d7676e4602",
      price: 170, isVeg: true, category: "Beverage", cuisine: "Beverages",
      moodTags: ["happy"], calories: 95, healthScore: 75, macros: { protein: 1, carbs: 22, fat: 0 },
      weatherTags: ["very_hot"], rating: 4.6, numReviews: 0 },

    // The Study Table - study mood: nuts/cashew ice cream + paneer butter masala
    { restaurant: r13._id, name: "Cashew & Almond Ice Cream", description: "Roasted cashews and almonds in creamy kulfi-style ice cream",
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f",
      price: 180, isVeg: true, category: "Dessert", cuisine: "Desserts",
      moodTags: ["study", "happy"], calories: 340, healthScore: 50, macros: { protein: 7, carbs: 30, fat: 20 },
      weatherTags: ["hot", "very_hot", "any"], rating: 4.6, numReviews: 0 },
    { restaurant: r13._id, name: "Mixed Nuts Trail Bowl", description: "Cashews, almonds, walnuts, and raisins",
      image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32",
      price: 150, isVeg: true, category: "Snack", cuisine: "Desserts",
      moodTags: ["study", "gym"], calories: 280, healthScore: 78, macros: { protein: 9, carbs: 18, fat: 22 },
      weatherTags: ["any"], rating: 4.5, numReviews: 0 },
    { restaurant: r13._id, name: "Paneer Butter Masala", description: "Cottage cheese cubes in rich buttery tomato gravy",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
      price: 280, isVeg: true, category: "Main Course", cuisine: "North Indian",
      moodTags: ["study", "happy"], calories: 460, healthScore: 48, macros: { protein: 18, carbs: 22, fat: 32 },
      weatherTags: ["cold", "any"], rating: 4.7, numReviews: 0 },
    { restaurant: r13._id, name: "Pistachio Kulfi", description: "Traditional Indian frozen dessert with pistachios",
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f",
      price: 130, isVeg: true, category: "Dessert", cuisine: "Desserts",
      moodTags: ["study", "happy"], calories: 260, healthScore: 52, macros: { protein: 5, carbs: 28, fat: 14 },
      weatherTags: ["hot", "very_hot", "any"], rating: 4.5, numReviews: 0 },
    { restaurant: r13._id, name: "Roasted Cashew Snack Pack", description: "Lightly salted roasted cashews, study-break size",
      image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32",
      price: 90, isVeg: true, category: "Snack", cuisine: "Desserts",
      moodTags: ["study"], calories: 190, healthScore: 70, macros: { protein: 6, carbs: 10, fat: 15 },
      weatherTags: ["any"], rating: 4.4, numReviews: 0 },

    // Punjabi Tadka
    { restaurant: r14._id, name: "Sarson Da Saag with Makki Roti", description: "Mustard greens curry with corn flatbread",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d",
      price: 260, isVeg: true, category: "Main Course", cuisine: "Punjabi",
      moodTags: ["happy"], calories: 420, healthScore: 62, macros: { protein: 12, carbs: 48, fat: 18 },
      weatherTags: ["cold"], rating: 4.4, numReviews: 0 },
    { restaurant: r14._id, name: "Tandoori Chicken (Half)", description: "Char-grilled marinated chicken",
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2",
      price: 350, isVeg: false, category: "Starter", cuisine: "Punjabi",
      moodTags: ["happy", "gym"], calories: 480, healthScore: 65, macros: { protein: 44, carbs: 6, fat: 28 },
      weatherTags: ["any"], rating: 4.6, numReviews: 0 },
    { restaurant: r14._id, name: "Amritsari Kulcha", description: "Stuffed leavened bread with spiced potatoes",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
      price: 140, isVeg: true, category: "Bread", cuisine: "Punjabi",
      moodTags: ["happy"], calories: 380, healthScore: 40, macros: { protein: 8, carbs: 55, fat: 16 },
      weatherTags: ["any"], rating: 4.3, numReviews: 0 },

    // Kerala Spice House
    { restaurant: r15._id, name: "Kerala Fish Curry", description: "Tangy coconut-based fish curry",
      image: "https://images.unsplash.com/photo-1626508035297-0cd27ab16e8a",
      price: 340, isVeg: false, category: "Main Course", cuisine: "Kerala",
      moodTags: ["happy"], calories: 380, healthScore: 68, macros: { protein: 30, carbs: 14, fat: 22 },
      weatherTags: ["any"], rating: 4.5, numReviews: 0 },
    { restaurant: r15._id, name: "Appam with Stew", description: "Fermented rice pancakes with veg/chicken stew",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc",
      price: 260, isVeg: false, category: "Main Course", cuisine: "Kerala",
      moodTags: ["happy", "study"], calories: 340, healthScore: 60, macros: { protein: 16, carbs: 42, fat: 12 },
      weatherTags: ["any"], rating: 4.4, numReviews: 0 },
    { restaurant: r15._id, name: "Coconut Prawn Curry", description: "Prawns simmered in spiced coconut milk",
      image: "https://images.unsplash.com/photo-1626508035297-0cd27ab16e8a",
      price: 420, isVeg: false, category: "Main Course", cuisine: "Kerala",
      moodTags: ["happy"], calories: 360, healthScore: 64, macros: { protein: 32, carbs: 10, fat: 20 },
      weatherTags: ["any"], rating: 4.6, numReviews: 0 },
  ];

  const createdFood = await FoodItem.insertMany(foodItems);

  console.log("Creating reviews...");
  await Review.create([
    { user: user1._id, restaurant: r1._id, rating: 5, comment: "Amazing butter chicken, very flavorful!" },
    { user: user2._id, restaurant: r1._id, rating: 4, comment: "Good ambience, slightly pricey." },
    { user: user1._id, restaurant: r2._id, rating: 5, comment: "Best healthy bowls in Pune." },
    { user: user2._id, restaurant: r3._id, rating: 4, comment: "Quick delivery, tasty noodles." },
    { user: user1._id, restaurant: r5._id, rating: 5, comment: "Pizza crust was perfect, will order again." },
    { user: user2._id, restaurant: r6._id, rating: 5, comment: "Freshest sushi I've had outside Japan." },
    { user: user1._id, restaurant: r8._id, rating: 4, comment: "Authentic dosa, just like home." },
    { user: user1._id, restaurant: r9._id, rating: 4, comment: "Juicy burger, fries were a bit soggy though." },
    { user: user2._id, restaurant: r11._id, rating: 5, comment: "Perfect post-workout meals, very high protein." },
    { user: user1._id, restaurant: r12._id, rating: 5, comment: "Best cold coffee in the city, super refreshing." },
    { user: user2._id, restaurant: r13._id, rating: 5, comment: "Paneer butter masala and kulfi combo is unbeatable." },
    { user: user1._id, restaurant: r14._id, rating: 4, comment: "Authentic dhaba taste, generous portions." },
    { user: user2._id, restaurant: r15._id, rating: 5, comment: "Fish curry tasted just like Kerala homestyle." },
  ]);

  console.log("Creating a sample order...");
  await Order.create({
    user: user1._id,
    restaurant: r1._id,
    items: [
      { foodItem: createdFood[0]._id, name: createdFood[0].name, price: createdFood[0].price, quantity: 2, addedBy: user1._id },
      { foodItem: createdFood[1]._id, name: createdFood[1].name, price: createdFood[1].price, quantity: 1, addedBy: user1._id },
    ],
    totalAmount: createdFood[0].price * 2 + createdFood[1].price,
    deliveryAddress: user1.address,
    paymentMethod: "upi",
    paymentStatus: "paid",
    status: "delivered",
    statusHistory: [{ status: "placed" }, { status: "delivered" }],
  });

  console.log("✅ Seed complete.");
  console.log("Login credentials:");
  console.log("Admin: admin@zomato.com / admin123");
  console.log("Owner: owner1@zomato.com / owner123");
  console.log("User:  user1@zomato.com / user123");

  await mongoose.connection.close();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
