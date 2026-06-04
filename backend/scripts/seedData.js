// const mongoose = require('mongoose');
// const Item = require('../models/Item');
// const { generateEmbedding } = require('../utils/embeddings');
// require('dotenv').config();

// const sampleItems = [
//   {
//     name: "Waterproof Rain Jacket",
//     description: "A durable waterproof jacket perfect for rainy days and outdoor adventures",
//     category: "Clothing",
//     image: "https://images.unsplash.com/photo-1558628016-5c631e0c4b9b?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Umbrella",
//     description: "Large automatic umbrella with wind-resistant frame for storm protection",
//     category: "Clothing",
//     image: "https://images.unsplash.com/photo-1546056379-3c7b98b2f6d9?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Rain Boots",
//     description: "Waterproof rubber boots with non-slip sole for wet weather",
//     category: "Clothing",
//     image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Board Game Collection",
//     description: "Classic board games perfect for indoor entertainment on rainy days",
//     category: "Toys & Games",
//     image: "https://images.unsplash.com/photo-1587128773460-2a8da8c16c7e?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Puzzle Set",
//     description: "1000-piece jigsaw puzzle for relaxing indoor activities",
//     category: "Toys & Games",
//     image: "https://images.unsplash.com/photo-1558628016-5c631e0c4b9b?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Camping Tent",
//     description: "4-person waterproof tent for outdoor adventures and camping trips",
//     category: "Sports & Outdoors",
//     image: "https://images.unsplash.com/photo-1504280390367-481e38c829eb?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Hiking Boots",
//     description: "Durable waterproof hiking boots with excellent grip for trail adventures",
//     category: "Sports & Outdoors",
//     image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop"
//   },
//   {
//     name: "LED Flashlight",
//     description: "Bright LED flashlight with long battery life for outdoor activities",
//     category: "Electronics",
//     image: "https://images.unsplash.com/photo-1572569123647-7dd2c0912e07?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Winter Coat",
//     description: "Warm insulated winter coat with hood for cold weather protection",
//     category: "Clothing",
//     image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Snow Boots",
//     description: "Insulated waterproof boots designed for snow and ice conditions",
//     category: "Clothing",
//     image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Space Heater",
//     description: "Portable electric heater for warming up cold rooms efficiently",
//     category: "Home & Garden",
//     image: "https://images.unsplash.com/photo-1584308666744-a24ff84d4dc3?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Hot Chocolate Mix",
//     description: "Premium hot chocolate mix for warm drinks on cold days",
//     category: "Food & Beverages",
//     image: "https://images.unsplash.com/photo-1544787219-7a04cb8ecd86?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Running Shoes",
//     description: "Lightweight athletic shoes designed for running and fitness activities",
//     category: "Sports & Outdoors",
//     image: "https://images.unsplash.com/photo-1542291026-7ee264c63e3f?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Yoga Mat",
//     description: "Non-slip exercise mat for yoga, pilates, and home workouts",
//     category: "Sports & Outdoors",
//     image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Dumbbell Set",
//     description: "Adjustable weight dumbbells for strength training at home",
//     category: "Sports & Outdoors",
//     image: "https://images.unsplash.com/photo-1517836354704-4eb8a8a2c5e6?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Laptop Computer",
//     description: "High-performance laptop for work, gaming, and entertainment",
//     category: "Electronics",
//     image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Wireless Headphones",
//     description: "Noise-cancelling Bluetooth headphones for music and calls",
//     category: "Electronics",
//     image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Smartphone",
//     description: "Latest smartphone with advanced camera and productivity features",
//     category: "Electronics",
//     image: "https://images.unsplash.com/photo-1511707171634-87f3910a5e57?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Coffee Maker",
//     description: "Automatic drip coffee maker for brewing fresh coffee daily",
//     category: "Home & Garden",
//     image: "https://images.unsplash.com/photo-1495474472287-4d71b2dd25a0?w=400&h=300&fit=crop"
//   },
//   {
//     name: "Blender",
//     description: "High-speed blender for smoothies, soups, and food preparation",
//     category: "Home & Garden",
//     image: "https://images.unsplash.com/photo-1584658383578-3d2e4f7f5e6c?w=400&h=300&fit=crop"
//   }
// ];

// async function seedDatabase() {
//   try {
//     // Connect to MongoDB
//     await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/smart-search-inventory');
//     console.log('Connected to MongoDB');

//     // Clear existing items
//     await Item.deleteMany({});
//     console.log('Cleared existing items');

//     // Add sample items with embeddings
//     for (const item of sampleItems) {
//       console.log(`Processing: ${item.name}`);
      
//       // Generate embedding
//       const textForEmbedding = `${item.name} ${item.description} ${item.category}`;
//       const embedding = await generateEmbedding(textForEmbedding);

//       // Create and save item
//       const newItem = new Item({
//         ...item,
//         embedding
//       });

//       await newItem.save();
//       console.log(`✓ Added: ${item.name}`);
//     }

//     console.log(`\n✅ Successfully seeded ${sampleItems.length} items!`);
    
//     // Display statistics
//     const totalItems = await Item.countDocuments();
//     const categories = await Item.distinct('category');
//     console.log(`\n📊 Database Statistics:`);
//     console.log(`Total Items: ${totalItems}`);
//     console.log(`Categories: ${categories.join(', ')}`);

//   } catch (error) {
//     console.error('❌ Error seeding database:', error);
//   } finally {
//     await mongoose.disconnect();
//     console.log('\n🔌 Disconnected from MongoDB');
//   }
// }

// // Run the seed function
// seedDatabase();


const mongoose = require('mongoose');
const Item = require('../models/Item');
const { generateEmbedding } = require('../utils/embeddings');
require('dotenv').config();

const sampleItems = [
  // --- CLOTHING (20 Items) ---
  {
    name: "Waterproof Rain Jacket",
    description: "A durable waterproof jacket perfect for rainy days and outdoor adventures",
    category: "Clothing",
    image: "https://picsum.photos/seed/rainjacket/400/300"
  },
  {
    name: "Umbrella",
    description: "Large automatic umbrella with wind-resistant frame for storm protection",
    category: "Clothing",
    image: "https://picsum.photos/seed/umbrella/400/300"
  },
  {
    name: "Rain Boots",
    description: "Waterproof rubber boots with non-slip sole for wet weather",
    category: "Clothing",
    image: "https://picsum.photos/seed/rainboots/400/300"
  },
  {
    name: "Winter Coat",
    description: "Warm insulated winter coat with hood for cold weather protection",
    category: "Clothing",
    image: "https://picsum.photos/seed/wintercoat/400/300"
  },
  {
    name: "Snow Boots",
    description: "Insulated waterproof boots designed for snow and ice conditions",
    category: "Clothing",
    image: "https://picsum.photos/seed/snowboots/400/300"
  },
  {
    name: "Leather Jacket",
    description: "Classic black leather biker jacket with premium metal zippers",
    category: "Clothing",
    image: "https://picsum.photos/seed/leatherjacket/400/300"
  },
  {
    name: "Woolen Scarf",
    description: "Soft and warm merino wool scarf for winter fashion and wind protection",
    category: "Clothing",
    image: "https://picsum.photos/seed/woolenscarf/400/300"
  },
  {
    name: "Thermal Gloves",
    description: "Touchscreen compatible windproof gloves with thermal fleece lining",
    category: "Clothing",
    image: "https://picsum.photos/seed/thermalgloves/400/300"
  },
  {
    name: "Running Socks",
    description: "Breathable moisture-wicking athletic socks with arch compression support",
    category: "Clothing",
    image: "https://picsum.photos/seed/runningsocks/400/300"
  },
  {
    name: "Denim Jeans",
    description: "Classic straight-fit blue denim jeans with durable stretch fabric",
    category: "Clothing",
    image: "https://picsum.photos/seed/denimjeans/400/300"
  },
  {
    name: "Sun Hat",
    description: "Wide-brim straw hat providing excellent UV protection for summer beach days",
    category: "Clothing",
    image: "https://picsum.photos/seed/sunhat/400/300"
  },
  {
    name: "Puffer Vest",
    description: "Lightweight packable down puffer vest for core body warmth",
    category: "Clothing",
    image: "https://picsum.photos/seed/puffervest/400/300"
  },
  {
    name: "Activewear Leggings",
    description: "High-waisted non-see-through athletic leggings for workout and yoga",
    category: "Clothing",
    image: "https://picsum.photos/seed/leggings/400/300"
  },
  {
    name: "Baseball Cap",
    description: "Adjustable cotton twill baseball cap with curved visor",
    category: "Clothing",
    image: "https://picsum.photos/seed/baseballcap/400/300"
  },
  {
    name: "Flannel Shirt",
    description: "Classic check patterned heavy cotton flannel shirt with double chest pockets",
    category: "Clothing",
    image: "https://picsum.photos/seed/flannelshirt/400/300"
  },
  {
    name: "Swimming Trunks",
    description: "Quick-dry mesh lined swim shorts with elastic waistband and pockets",
    category: "Clothing",
    image: "https://picsum.photos/seed/swimmingtrunks/400/300"
  },
  {
    name: "Pajama Set",
    description: "Comfortable soft cotton button-up long sleeve pajama set for sleepwear",
    category: "Clothing",
    image: "https://picsum.photos/seed/pajamas/400/300"
  },
  {
    name: "Silk Tie",
    description: "Handcrafted premium silk necktie for formal office and wedding events",
    category: "Clothing",
    image: "https://picsum.photos/seed/silktie/400/300"
  },
  {
    name: "Aviator Sunglasses",
    description: "Classic metal-framed aviator sunglasses with polarized UV protection lenses",
    category: "Clothing",
    image: "https://picsum.photos/seed/aviator/400/300"
  },
  {
    name: "Leather Belt",
    description: "Reversible black and brown full-grain genuine leather belt with steel buckle",
    category: "Clothing",
    image: "https://picsum.photos/seed/leatherbelt/400/300"
  },

  // --- TOYS & GAMES (20 Items) ---
  {
    name: "Board Game Collection",
    description: "Classic board games perfect for indoor entertainment on rainy days",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/boardgames/400/300"
  },
  {
    name: "Puzzle Set",
    description: "1000-piece jigsaw puzzle for relaxing indoor activities",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/puzzle/400/300"
  },
  {
    name: "Building Blocks Set",
    description: "500-piece colorful interlocking plastic building blocks for kids creative play",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/buildingblocks/400/300"
  },
  {
    name: "Remote Control Car",
    description: "High-speed off-road RC monster truck with rechargeable battery pack",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/rccar/400/300"
  },
  {
    name: "Wooden Chess Set",
    description: "Handcrafted folding wooden chessboard with magnetic chess pieces",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/chess/400/300"
  },
  {
    name: "Modeling Clay Kit",
    description: "Non-toxic multi-color air dry modeling clay with sculpting tools",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/modelingclay/400/300"
  },
  {
    name: "Plush Teddy Bear",
    description: "Ultra-soft cuddly brown teddy bear plush toy for toddlers",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/teddybear/400/300"
  },
  {
    name: "Stunt Kite",
    description: "Dual-line stunt kite with durable fiberglass frame for outdoor wind sports",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/stuntkite/400/300"
  },
  {
    name: "Action Figure",
    description: "Articulated sci-fi superhero action figure with removable accessories",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/actionfigure/400/300"
  },
  {
    name: "Water Gun Blaster",
    description: "High capacity pump-action water gun toy for summer pool parties",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/watergun/400/300"
  },
  {
    name: "Dollhouse Playset",
    description: "Three-story wooden dollhouse with miniature furniture and accessories",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/dollhouse/400/300"
  },
  {
    name: "Fidget Spinner Pack",
    description: "Three-pack durable high-speed rotation sensory metal fidget spinners",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/fidget/400/300"
  },
  {
    name: "Magic Kit",
    description: "Step-by-step beginner magic trick prop set with instructions manual",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/magickit/400/300"
  },
  {
    name: "Art Painting Kit",
    description: "Comprehensive art set with watercolors, acrylics, brushes, and sketching pads",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/artkit/400/300"
  },
  {
    name: "Dinosaur Toy Pack",
    description: "Realistic educational plastic dinosaur figurines representing different species",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/dinosaur/400/300"
  },
  {
    name: "Bubble Blower Machine",
    description: "Automatic bubble blower toy machine producing hundreds of bubbles per minute",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/bubblemachine/400/300"
  },
  {
    name: "Toy Train Track Set",
    description: "Classic electric toy train set with loop track and station props",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/toytrain/400/300"
  },
  {
    name: "Card Game Expansion",
    description: "Hilarious party card game expansion pack for group entertainment",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/cardgame/400/300"
  },
  {
    name: "Yo-Yo Pro",
    description: "Professional metal unresponsive yo-yo with extra strings and finger glove",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/yoyo/400/300"
  },
  {
    name: "Dartboard Set",
    description: "Official size steel tip dartboard with self-healing sisal fiber and darts",
    category: "Toys & Games",
    image: "https://picsum.photos/seed/dartboard/400/300"
  },

  // --- SPORTS & OUTDOORS (20 Items) ---
  {
    name: "Camping Tent",
    description: "4-person waterproof tent for outdoor adventures and camping trips",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/tent/400/300"
  },
  {
    name: "Hiking Boots",
    description: "Durable waterproof hiking boots with excellent grip for trail adventures",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/hikingboots/400/300"
  },
  {
    name: "Running Shoes",
    description: "Lightweight athletic shoes designed for running and fitness activities",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/runningshoes/400/300"
  },
  {
    name: "Yoga Mat",
    description: "Non-slip exercise mat for yoga, pilates, and home workouts",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/yogamat/400/300"
  },
  {
    name: "Dumbbell Set",
    description: "Adjustable weight dumbbells for strength training at home",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/dumbbells/400/300"
  },
  {
    name: "Sleeping Bag",
    description: "Cold weather mummy sleeping bag for outdoor camping and backpacking trips",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/sleepingbag/400/300"
  },
  {
    name: "Hiking Backpack",
    description: "Large 65L internal frame travel backpack with rain cover for hiking",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/hikingpack/400/300"
  },
  {
    name: "Water Bottle",
    description: "Double-walled vacuum insulated stainless steel water bottle for cold drinks",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/waterbottle/400/300"
  },
  {
    name: "Binoculars",
    description: "High power waterproof compact binoculars for bird watching and hiking",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/binoculars/400/300"
  },
  {
    name: "Mountain Bike",
    description: "21-speed adult mountain bike with front suspension and dual disc brakes",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/mountainbike/400/300"
  },
  {
    name: "Bike Helmet",
    description: "Adjustable adult bike helmet with high impact protection and safety light",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/bikehelmet/400/300"
  },
  {
    name: "Skateboard Complete",
    description: "Double kick trick skateboard complete with maple wood deck and smooth wheels",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/skateboard/400/300"
  },
  {
    name: "Tennis Racket",
    description: "Lightweight graphite composite tennis racket with premium grip tape",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/tennis/400/300"
  },
  {
    name: "Soccer Ball",
    description: "Official match size soccer ball with reinforced bladder for shape retention",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/soccer/400/300"
  },
  {
    name: "Basketball",
    description: "Premium leather indoor/outdoor basketball with deep channels for control",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/basketball/400/300"
  },
  {
    name: "Camping Stove",
    description: "Portable single burner propane camping stove with piezo auto ignition",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/campstove/400/300"
  },
  {
    name: "Hammock",
    description: "Double camping parachute nylon hammock with tree straps and carabiners",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/hammock/400/300"
  },
  {
    name: "Resistance Bands",
    description: "Set of five stackable loop exercise resistance bands for fitness training",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/resistance/400/300"
  },
  {
    name: "Snorkel Mask Set",
    description: "Anti-fog panoramic view tempered glass snorkel mask and dry top snorkel",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/snorkel/400/300"
  },
  {
    name: "Trekking Poles",
    description: "Collapsible shock-absorbent aluminum trekking poles for outdoor trail hiking",
    category: "Sports & Outdoors",
    image: "https://picsum.photos/seed/trekking/400/300"
  },

  // --- ELECTRONICS (20 Items) ---
  {
    name: "LED Flashlight",
    description: "Bright LED flashlight with long battery life for outdoor activities",
    category: "Electronics",
    image: "https://picsum.photos/seed/flashlight/400/300"
  },
  {
    name: "Laptop Computer",
    description: "High-performance laptop for work, gaming, and entertainment",
    category: "Electronics",
    image: "https://picsum.photos/seed/laptop/400/300"
  },
  {
    name: "Wireless Headphones",
    description: "Noise-cancelling Bluetooth headphones for music and calls",
    category: "Electronics",
    image: "https://picsum.photos/seed/headphones/400/300"
  },
  {
    name: "Smartphone",
    description: "Latest smartphone with advanced camera and productivity features",
    category: "Electronics",
    image: "https://picsum.photos/seed/smartphone/400/300"
  },
  {
    name: "Smartwatch Fitness Tracker",
    description: "Waterproof smartwatch monitoring heart rate, sleep steps and phone alerts",
    category: "Electronics",
    image: "https://picsum.photos/seed/smartwatch/400/300"
  },
  {
    name: "Mechanical Keyboard",
    description: "RGB backlit mechanical gaming keyboard with tactile blue switches",
    category: "Electronics",
    image: "https://picsum.photos/seed/keyboard/400/300"
  },
  {
    name: "Wireless Mouse",
    description: "Ergonomic vertical wireless mouse with adjustable DPI and silent clicks",
    category: "Electronics",
    image: "https://picsum.photos/seed/mouse/400/300"
  },
  {
    name: "Action Camera",
    description: "4K waterproof action camera with electronic image stabilization and accessories",
    category: "Electronics",
    image: "https://picsum.photos/seed/actioncam/400/300"
  },
  {
    name: "Computer Monitor",
    description: "27-inch IPS full HD computer monitor with eye care technology",
    category: "Electronics",
    image: "https://picsum.photos/seed/monitor/400/300"
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable waterproof wireless Bluetooth speaker with heavy bass sound",
    category: "Electronics",
    image: "https://picsum.photos/seed/speaker/400/300"
  },
  {
    name: "Tablet Device",
    description: "10-inch high resolution touch screen tablet for media and gaming",
    category: "Electronics",
    image: "https://picsum.photos/seed/tablet/400/300"
  },
  {
    name: "Wi-Fi Router",
    description: "Dual-band high speed gigabit Wi-Fi router with multi-antenna coverage",
    category: "Electronics",
    image: "https://picsum.photos/seed/router/400/300"
  },
  {
    name: "Power Bank",
    description: "Ultra high capacity 20000mAh portable charger power bank with fast charging",
    category: "Electronics",
    image: "https://picsum.photos/seed/powerbank/400/300"
  },
  {
    name: "Condenser Microphone",
    description: "USB cardioid condenser microphone with pop filter and adjustable arm stand",
    category: "Electronics",
    image: "https://picsum.photos/seed/microphone/400/300"
  },
  {
    name: "VR Headset",
    description: "Standalone virtual reality gaming headset with motion controllers",
    category: "Electronics",
    image: "https://picsum.photos/seed/vrheadset/400/300"
  },
  {
    name: "External Hard Drive",
    description: "2TB portable external hard drive for data backup and file storage",
    category: "Electronics",
    image: "https://picsum.photos/seed/harddrive/400/300"
  },
  {
    name: "Smart Home Plug",
    description: "Wi-Fi smart plug outlet socket working with voice control assistants",
    category: "Electronics",
    image: "https://picsum.photos/seed/smartplug/400/300"
  },
  {
    name: "Mini Projector",
    description: "Portable LED movie projector supporting full HD theater projection",
    category: "Electronics",
    image: "https://picsum.photos/seed/projector/400/300"
  },
  {
    name: "Charging Dock Station",
    description: "Multi-device bamboo wood desktop organizer charging stand holder",
    category: "Electronics",
    image: "https://picsum.photos/seed/chargingdock/400/300"
  },
  {
    name: "Camera Tripod",
    description: "Lightweight adjustable aluminum tripod stand with phone mount holder",
    category: "Electronics",
    image: "https://picsum.photos/seed/tripod/400/300"
  },

  // --- HOME & GARDEN (20 Items) ---
  {
    name: "Space Heater",
    description: "Portable electric heater for warming up cold rooms efficiently",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/heater/400/300"
  },
  {
    name: "Coffee Maker",
    description: "Automatic drip coffee maker for brewing fresh coffee daily",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/coffeemaker/400/300"
  },
  {
    name: "Blender",
    description: "High-speed blender for smoothies, soups, and food preparation",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/blender/400/300"
  },
  {
    name: "Air Fryer XL",
    description: "Digital touchscreen hot air fryer for healthy oil-free cooking",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/airfryer/400/300"
  },
  {
    name: "Electric Kettle",
    description: "Rapid boil glass electric kettle with blue LED auto shutoff safety",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/kettle/400/300"
  },
  {
    name: "Slow Cooker",
    description: "Programmable stainless steel slow cooker crock pot with locking lid",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/slowcooker/400/300"
  },
  {
    name: "Chef Knife Set",
    description: "Premium stainless steel kitchen knife block set with sharpening tool",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/knifeseet/400/300"
  },
  {
    name: "Bamboo Cutting Boards",
    description: "Set of three kitchen cutting boards with deep juice grooves",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/cuttingboards/400/300"
  },
  {
    name: "Dinnerware Set",
    description: "18-piece scratch-resistant ceramic plates and bowls dinnerware set",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/dinnerware/400/300"
  },
  {
    name: "Food Storage Containers",
    description: "Leakproof glass food storage containers meal prep boxes with lids",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/foodcontainers/400/300"
  },
  {
    name: "Robot Vacuum Cleaner",
    description: "Automatic smart robotic vacuum cleaner with path planning mapping",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/robotvac/400/300"
  },
  {
    name: "Spray Mop",
    description: "Microfiber spray mop floor cleaner with washable pads refills",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/spraymop/400/300"
  },
  {
    name: "Memory Foam Pillow",
    description: "Ergonomic orthopedic contour memory foam pillow for neck pain relief",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/foampillow/400/300"
  },
  {
    name: "Bed Sheets Set",
    description: "Breathable cooling luxury microfiber bed sheet set with deep pockets",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/bedsheets/400/300"
  },
  {
    name: "Weighted Blanket",
    description: "Heavy therapeutic weighted blanket for anxiety relief and better sleep",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/weightedblanket/400/300"
  },
  {
    name: "Blackout Curtains",
    description: "Thermal insulated window panel blackout drapery curtains for bedroom",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/curtains/400/300"
  },
  {
    name: "LED Desk Lamp",
    description: "Dimmable eye-caring table desk lamp with USB charging port",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/desklamp/400/300"
  },
  {
    name: "Wall Clock",
    description: "Non-ticking silent quartz decorative wall clock for living room",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/wallclock/400/300"
  },
  {
    name: "Cool Mist Humidifier",
    description: "Quiet ultrasonic cool mist air humidifier for bedroom office nurseries",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/humidifier/400/300"
  },
  {
    name: "Indoor Plant Pots",
    description: "Self-watering plastic flower plant pots with drainage holes",
    category: "Home & Garden",
    image: "https://picsum.photos/seed/plantpots/400/300"
  },

  // --- FOOD & BEVERAGES (20 Items) ---
  {
    name: "Hot Chocolate Mix",
    description: "Premium hot chocolate mix for warm drinks on cold days",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/hotchocolate/400/300"
  },
  {
    name: "Organic Green Tea",
    description: "Premium loose leaf organic green tea rich in antioxidants",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/greentea/400/300"
  },
  {
    name: "Roasted Coffee Beans",
    description: "Whole bean dark roast organic arabica coffee beans fresh bag",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/coffeebeans/400/300"
  },
  {
    name: "Assorted Herbal Teas",
    description: "Variety pack sampler box of caffeine-free fruit and herbal teas",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/herbalteas/400/300"
  },
  {
    name: "Maple Syrup",
    description: "Pure grade-A Canadian maple syrup in decorative glass jug",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/maplesyrup/400/300"
  },
  {
    name: "Wildflower Honey",
    description: "Raw unfiltered domestic wildflower honey squeezed bottle",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/wildflowerhoney/400/300"
  },
  {
    name: "Dark Chocolate Bars",
    description: "Pack of organic fair-trade dark chocolate bars with sea salt",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/darkchocolate/400/300"
  },
  {
    name: "Gourmet Olive Oil",
    description: "Cold pressed extra virgin olive oil bottle from Mediterranean estate",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/oliveoil/400/300"
  },
  {
    name: "Balsamic Vinegar",
    description: "Aged sweet and tangy dark balsamic vinegar glass bottle",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/balsamic/400/300"
  },
  {
    name: "Mixed Nuts Pack",
    description: "Roasted and salted cashews, almonds, walnuts, and pecans snack mix",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/mixednuts/400/300"
  },
  {
    name: "Dried Fruit Assortment",
    description: "Sweet sun-dried mangoes, apricots, cranberries, and raisins energy mix",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/driedfruit/400/300"
  },
  {
    name: "Granola Bar Pack",
    description: "Chewy healthy whole grain oat chocolate chip granola bars snacks",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/granolabars/400/300"
  },
  {
    name: "Protein Powder Whey",
    description: "Rich chocolate flavor whey protein isolate powder tub for workouts",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/protein/400/300"
  },
  {
    name: "Sea Salt Crackers",
    description: "Crispy gluten-free baked sea salt crackers snacks crackers box",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/crackers/400/300"
  },
  {
    name: "Ground Turmeric Spice",
    description: "Organic premium ground golden turmeric root powder spice jar",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/turmeric/400/300"
  },
  {
    name: "Himalayan Pink Salt",
    description: "Pure coarse Himalayan pink mineral salt crystals grinder refill",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/pinksalt/400/300"
  },
  {
    name: "Black Pepper Grinder",
    description: "Premium black peppercorns glass spice grinder mills bottle",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/blackpepper/400/300"
  },
  {
    name: "Chai Tea Latte Mix",
    description: "Spicy sweet instant powder chai tea latte drink mix canister",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/chaimix/400/300"
  },
  {
    name: "Apple Cider Vinegar",
    description: "Raw unfiltered organic apple cider vinegar with the mother bottle",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/acv/400/300"
  },
  {
    name: "Spicy Chilli Sauce",
    description: "Fermented hot pepper chilli sauce bottle with garlic and vinegar",
    category: "Food & Beverages",
    image: "https://picsum.photos/seed/chillisauce/400/300"
  },

  // --- OFFICE SUPPLIES (20 Items) ---
  {
    name: "Leather Journal Planner",
    description: "Elegant refillable leather bound journal notebook diary with pen loop",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/leatherjournal/400/300"
  },
  {
    name: "Gel Pens Multipack",
    description: "Multi-color fine point smooth writing premium ink gel pens set",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/gelpens/400/300"
  },
  {
    name: "Dry Erase Markers",
    description: "Low odor chisel tip dry erase white board markers colorful pack",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/dryerase/400/300"
  },
  {
    name: "Desk Organizer Caddy",
    description: "Space-saving mesh metal drawer desk organizer stationery pen holder",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/deskorganizer/400/300"
  },
  {
    name: "Paper Shredder",
    description: "High-security cross-cut paper credit card CD shredder bin machine",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/papershredder/400/300"
  },
  {
    name: "Sticky Notes Cube",
    description: "Bright colorful self-sticky notes pads cubes messages reminders",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/stickynotes/400/300"
  },
  {
    name: "Heavy Duty Stapler",
    description: "Desktop standard manual stapler with premium staples box bundle",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/stapler/400/300"
  },
  {
    name: "Calculator Desktop",
    description: "Large solar dual power business office standard calculator screen",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/calculator/400/300"
  },
  {
    name: "Ergonomic Footrest",
    description: "Under desk memory foam cushion footrest stand supportive pad",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/footrest/400/300"
  },
  {
    name: "Laminator Machine",
    description: "A4 compact thermal hot cold office home pouch laminating machine",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/laminating/400/300"
  },
  {
    name: "Presentation Clicker",
    description: "Wireless USB RF remote slideshow presentation laser pointer controller",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/clicker/400/300"
  },
  {
    name: "Filing Folders Pack",
    description: "Manila legal/letter size hanging filing cabinet dividers tabs folders",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/filingfolders/400/300"
  },
  {
    name: "Tape Dispenser Set",
    description: "Desktop heavy weighted sticky clear cello tape cutter holder station",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/tapedispenser/400/300"
  },
  {
    name: "Dry Erase Board",
    description: "Magnetic hanging whiteboard aluminum frame whiteboard for home classroom",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/whiteboard/400/300"
  },
  {
    name: "Double Sided Scissors",
    description: "Comfort grip stainless steel paper cutting crafting scissors scissors",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/scissors/400/300"
  },
  {
    name: "Push Pins Jar",
    description: "Clear plastic steel point wall map thumb tacks push pins jar",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/pushpins/400/300"
  },
  {
    name: "Paper Clips Multipack",
    description: "Jumbo standard vinyl coated colored rust proof paper clips holder",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/paperclips/400/300"
  },
  {
    name: "Highlighters Chisel",
    description: "Fluorescent yellow pink green pocket liquid ink chisel highlighters",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/highlighters/400/300"
  },
  {
    name: "Laptop Desk Stand",
    description: "Ventilated mesh folding laptop computer elevator cooler support stand",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/laptopstand/400/300"
  },
  {
    name: "Desk Mat Pad",
    description: "Waterproof non-slip PU leather dual side office desk protector mat",
    category: "Office Supplies",
    image: "https://picsum.photos/seed/deskmat/400/300"
  },

  // --- BOOKS & MEDIA (20 Items) ---
  {
    name: "Sci-Fi Fiction Book",
    description: "Epic space opera exploration sci-fi novel paperback book copy",
    category: "Books & Media",
    image: "https://picsum.photos/seed/scifibook/400/300"
  },
  {
    name: "Mystery Thriller Novel",
    description: "Grips pages suspensive murder mystery crime investigation hardcover novel",
    category: "Books & Media",
    image: "https://picsum.photos/seed/mysterybook/400/300"
  },
  {
    name: "Self-Help Success Guide",
    description: "Strategies habits peak performance motivation self development paperback book",
    category: "Books & Media",
    image: "https://picsum.photos/seed/selfhelp/400/300"
  },
  {
    name: "Healthy Cooking Book",
    description: "Easy nutritious quick meal recipes food prep cookbook with illustrations",
    category: "Books & Media",
    image: "https://picsum.photos/seed/cookbook/400/300"
  },
  {
    name: "History Memoir Biography",
    description: "Inspirational life journey challenges political leader personal biography book",
    category: "Books & Media",
    image: "https://picsum.photos/seed/historybook/400/300"
  },
  {
    name: "Learn Coding Guide",
    description: "Beginner step-by-step programming language reference tutorial guide manual",
    category: "Books & Media",
    image: "https://picsum.photos/seed/codingbook/400/300"
  },
  {
    name: "Children Storybook Set",
    description: "Colorful illustrated classic bedtime fairy tales stories collection books",
    category: "Books & Media",
    image: "https://picsum.photos/seed/storybooks/400/300"
  },
  {
    name: "World Travel Atlas",
    description: "Full color geographical world maps indexes reference statistics atlas book",
    category: "Books & Media",
    image: "https://picsum.photos/seed/atlasbook/400/300"
  },
  {
    name: "Sketchbook Drawing Pad",
    description: "Spiral bound high quality heavy paper drawing sketching notebook pad",
    category: "Books & Media",
    image: "https://picsum.photos/seed/drawingpad/400/300"
  },
  {
    name: "Language Learn CD Box",
    description: "Complete audio course workbook kit for foreign language study beginner",
    category: "Books & Media",
    image: "https://picsum.photos/seed/languageset/400/300"
  },
  {
    name: "Classic Rock Vinyl Record",
    description: "Remastered high fidelity classic rock band legendary hits studio album vinyl",
    category: "Books & Media",
    image: "https://picsum.photos/seed/vinylrecord/400/300"
  },
  {
    name: "Acoustic Guitar Book",
    description: "Chords fingerpicking acoustic guitar tabs music lessons method book",
    category: "Books & Media",
    image: "https://picsum.photos/seed/guitarbook/400/300"
  },
  {
    name: "Financial Planner Book",
    description: "Personal money wealth budgeting savings debt tracker workbook journal",
    category: "Books & Media",
    image: "https://picsum.photos/seed/financebook/400/300"
  },
  {
    name: "Philosophy Philosophy Book",
    description: "Classic moral ethics ancient wisdom philosophy collection essays book",
    category: "Books & Media",
    image: "https://picsum.photos/seed/philosophy/400/300"
  },
  {
    name: "Nature Photo Book",
    description: "Beautiful landscape wildlife photography hardcover coffee table art book",
    category: "Books & Media",
    image: "https://picsum.photos/seed/naturebook/400/300"
  },
  {
    name: "Sudoku Puzzle Book",
    description: "Dozens brain training sudoku puzzles various difficulty levels booklet",
    category: "Books & Media",
    image: "https://picsum.photos/seed/sudokubook/400/300"
  },
  {
    name: "Gardening Guide Book",
    description: "Urban vegetable herb container gardening tips planting handbook book",
    category: "Books & Media",
    image: "https://picsum.photos/seed/gardenbook/400/300"
  },
  {
    name: "Mindfulness Meditation",
    description: "Stress reduction deep breathing relaxation techniques guide booklet CD",
    category: "Books & Media",
    image: "https://picsum.photos/seed/meditationbook/400/300"
  },
  {
    name: "Fitness Workout Log",
    description: "Daily exercises routine sets weights calories tracker notebook journal",
    category: "Books & Media",
    image: "https://picsum.photos/seed/workoutlog/400/300"
  },
  {
    name: "Watercolor Painting Book",
    description: "Step techniques blending watercolor painting guide book for beginners",
    category: "Books & Media",
    image: "https://picsum.photos/seed/watercolorbook/400/300"
  },

  // --- AUTOMOTIVE (20 Items) ---
  {
    name: "Car Wash Cleaning Kit",
    description: "Complete car exterior washing wax shampoo sponge microfiber towel kit",
    category: "Automotive",
    image: "https://picsum.photos/seed/carwash/400/300"
  },
  {
    name: "OBD2 Scanner Reader",
    description: "Universal engine fault code diagnostic scan reader tool scanner code",
    category: "Automotive",
    image: "https://picsum.photos/seed/obd2/400/300"
  },
  {
    name: "Car Phone Mount Holder",
    description: "Dashboard windshield air vent magnetic gravity smartphone cradle mount",
    category: "Automotive",
    image: "https://picsum.photos/seed/carphonemount/400/300"
  },
  {
    name: "Digital Tire Pressure Gauge",
    description: "Backlit LCD display accurate tire check pressure monitoring tool",
    category: "Automotive",
    image: "https://picsum.photos/seed/tiregauge/400/300"
  },
  {
    name: "Windshield Wiper Blades",
    description: "All weather silent silicone windshield front window clean wiper pair",
    category: "Automotive",
    image: "https://picsum.photos/seed/wipers/400/300"
  },
  {
    name: "Jumper Cables Booster",
    description: "Heavy duty copper clamp emergency battery power booster jumper cables",
    category: "Automotive",
    image: "https://picsum.photos/seed/jumpercables/400/300"
  },
  {
    name: "Portable Air Compressor",
    description: "12V digital smart electric tire pump inflator power tool car bike",
    category: "Automotive",
    image: "https://picsum.photos/seed/aircompressor/400/300"
  },
  {
    name: "Car Trash Can Bin",
    description: "Leakproof waterproof mini hanging car garbage trash collector basket",
    category: "Automotive",
    image: "https://picsum.photos/seed/cartrash/400/300"
  },
  {
    name: "Seat Organizer Pocket",
    description: "Backseat durable PU leather kick protector storage pocket pockets",
    category: "Automotive",
    image: "https://picsum.photos/seed/seatorganizer/400/300"
  },
  {
    name: "Steering Wheel Cover",
    description: "Genuine anti-slip sweat absorption steering wheel protective leather wrap",
    category: "Automotive",
    image: "https://picsum.photos/seed/wheelcover/400/300"
  },
  {
    name: "Car Trunk Organizer",
    description: "Collapsible durable trunk divider storage box with securing straps",
    category: "Automotive",
    image: "https://picsum.photos/seed/trunkorganizer/400/300"
  },
  {
    name: "Leather Cleaner Spray",
    description: "Premium leather seats dashboard restorer shine spray cleaner bottle",
    category: "Automotive",
    image: "https://picsum.photos/seed/leathercleaner/400/300"
  },
  {
    name: "Scratch Remover Wax",
    description: "Car paint scratch swirl remover buffer cream wax polish kit bottle",
    category: "Automotive",
    image: "https://picsum.photos/seed/scratchremover/400/300"
  },
  {
    name: "Car Floor Mats Set",
    description: "Heavy duty all weather deep groove rubber floor protector mats set",
    category: "Automotive",
    image: "https://picsum.photos/seed/floormats/400/300"
  },
  {
    name: "Windshield Sun Shade",
    description: "Reflective foldable windshield sun protective shade car cooling visor",
    category: "Automotive",
    image: "https://picsum.photos/seed/sunshade/400/300"
  },
  {
    name: "Seat Cushion Gel",
    description: "Memory foam tailbone relief orthopaedic driving seat cushion pad",
    category: "Automotive",
    image: "https://picsum.photos/seed/seatcushion/400/300"
  },
  {
    name: "Car Charger USB",
    description: "Dual quick charge port metal mini adapter socket plugin car charger",
    category: "Automotive",
    image: "https://picsum.photos/seed/carcharger/400/300"
  },
  {
    name: "Dash Cam Front Camera",
    description: "Full HD night vision loop recording wide angle motion sensor dash cam",
    category: "Automotive",
    image: "https://picsum.photos/seed/dashcam/400/300"
  },
  {
    name: "Emergency Roadside Kit",
    description: "First aid triangle reflector tow strap emergency tools safety kit",
    category: "Automotive",
    image: "https://picsum.photos/seed/emergencyroad/400/300"
  },
  {
    name: "Microfiber Cloths Pack",
    description: "Lint free ultra soft absorbent wax polishing detailing cloths pack",
    category: "Automotive",
    image: "https://picsum.photos/seed/microfiber/400/300"
  },

  // --- HEALTH & BEAUTY (20 Items) ---
  {
    name: "Electric Toothbrush Pro",
    description: "Rechargeable sonic electric toothbrush travel case timers brush heads",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/toothbrush/400/300"
  },
  {
    name: "Moisturizing Face Wash",
    description: "Gentle hydrating facial cleanser foaming face wash lotion cream bottle",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/facewash/400/300"
  },
  {
    name: "Sunscreen SPF 50",
    description: "Broad spectrum water resistant moisturizing sunscreen body lotion tube",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/sunscreen/400/300"
  },
  {
    name: "Argan Hair Oil",
    description: "Nourishing organic Moroccan argan oil serum for dry damaged hair frizz",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/hairoil/400/300"
  },
  {
    name: "Essential Oil Diffuser",
    description: "Ultrasonic aromatherapy oil diffuser cool mist humidifier color light",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/diffuser/400/300"
  },
  {
    name: "Massage Roller Ball",
    description: "Trigger point muscle relief deep tissue therapy massage roller tool",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/massage/400/300"
  },
  {
    name: "Face Moisturizer Gel",
    description: "Hyaluronic acid water gel face lotion cream dry skin hydrating",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/moisturizer/400/300"
  },
  {
    name: "Makeup Brush Set",
    description: "Synthetic fiber powder foundation blending eyeshadow makeup brushes bag",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/brushes/400/300"
  },
  {
    name: "Lip Balm Pack",
    description: "Variety pack moisturizing organic beeswax lip balms tubes repair dry",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/lipbalm/400/300"
  },
  {
    name: "Exfoliating Scrub",
    description: "Organic brown sugar body scrub coconut oil exfoliating skin glow jar",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/bodyscrub/400/300"
  },
  {
    name: "Vitamin C Serum",
    description: "Anti aging skin brightening hyaluronic acid facial vitamin c serum",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/vitaminc/400/300"
  },
  {
    name: "Hair Dryer Blow",
    description: "Professional ionic ceramic powerful blow hair dryer diffusers nozzle",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/hairdryer/400/300"
  },
  {
    name: "Pumice Stone Foot",
    description: "Natural volcanic pumice stone foot scrub dead dry skin calluses remover",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/pumice/400/300"
  },
  {
    name: "Jade Roller Guasha",
    description: "Natural jade stone face massage roller guasha scrap board anti wrinkles",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/jaderoller/400/300"
  },
  {
    name: "Sheet Mask Pack",
    description: "Hydrating soothing tea tree honey collagen beauty face sheet masks pack",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/sheetmask/400/300"
  },
  {
    name: "Epsom Bath Salt",
    description: "Pure mineral magnesium sulphate lavender sleep relaxing bath soak bag",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/epsomsalt/400/300"
  },
  {
    name: "Shaving Cream Foam",
    description: "Moisturizing sensitive skin aloe vera shaving foam cream canister",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/shavingcream/400/300"
  },
  {
    name: "Safety Razor Metal",
    description: "Classic double edge safety razor chrome plated shaving tool razor handle",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/safetyrazor/400/300"
  },
  {
    name: "Nail Grooming Kit",
    description: "Professional stainless steel manicure pedicure nail clipper tweezers set",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/manicure/400/300"
  },
  {
    name: "Eye Cream Anti Aging",
    description: "Under eye circles puffiness fine lines wrinkles moisturizing eye gel",
    category: "Health & Beauty",
    image: "https://picsum.photos/seed/eyecream/400/300"
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/smart-search-inventory'
    );

    console.log('✅ Connected to MongoDB');

    // Clear existing items
    await Item.deleteMany({});
    console.log('🗑️ Cleared existing items');

    // Add sample items with embeddings
    for (const item of sampleItems) {
      console.log(`Processing: ${item.name}`);

      // Generate embedding
      const textForEmbedding = `${item.name} ${item.description} ${item.category}`;
      const embedding = await generateEmbedding(textForEmbedding);

      // Create item
      const newItem = new Item({
        ...item,
        embedding
      });

      // Save item
      await newItem.save();

      console.log(`✔ Added: ${item.name}`);
    }

    console.log(`\n Successfully seeded ${sampleItems.length} items!`);

    // Statistics
    const totalItems = await Item.countDocuments();
    const categories = await Item.distinct('category');

    console.log('\n Database Statistics');
    console.log(`Total Items: ${totalItems}`);
    console.log(`Categories: ${categories.join(', ')}`);

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n Disconnected from MongoDB');
  }
}

// Run seeder
seedDatabase();