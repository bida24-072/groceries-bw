// Stores and products. Prices in BWP.
const STORES = [
  { id: "choppies-gabs",  name: "Choppies",  area: "Gaborone",  branch: "Broadhurst",      delivery: 25, eta: "60–90 min" },
  { id: "pnp-gabs",       name: "Pick n Pay", area: "Gaborone", branch: "Game City",       delivery: 30, eta: "60–90 min" },
  { id: "shoprite-gabs",  name: "Shoprite",  area: "Gaborone",  branch: "Rail Park Mall",  delivery: 25, eta: "60–90 min" },
  { id: "shoppers-gabs",  name: "Shoppers",  area: "Gaborone",  branch: "Mogoditshane",    delivery: 25, eta: "90–120 min" },
  { id: "choppies-franc", name: "Choppies",  area: "Francistown", branch: "CBD",           delivery: 25, eta: "60–90 min" },
  { id: "pnp-franc",      name: "Pick n Pay", area: "Francistown", branch: "Blue Jacket",  delivery: 30, eta: "60–90 min" }
];

const PRODUCTS = [
  { id: "p1",  storeId: "choppies-gabs",  name: "Maize Meal 10kg",        category: "Staples",  price: 89.90, image: "🌽" },
  { id: "p2",  storeId: "choppies-gabs",  name: "Sunflower Oil 2L",       category: "Staples",  price: 42.50, image: "🛢️" },
  { id: "p3",  storeId: "choppies-gabs",  name: "White Bread 700g",       category: "Bakery",   price: 14.50, image: "🍞" },
  { id: "p4",  storeId: "choppies-gabs",  name: "Full Cream Milk 1L",     category: "Dairy",    price: 18.90, image: "🥛" },
  { id: "p5",  storeId: "choppies-gabs",  name: "Rice 2kg",               category: "Staples",  price: 34.00, image: "🍚" },
  { id: "p6",  storeId: "choppies-gabs",  name: "Washing Powder 1kg",     category: "Household", price: 29.90, image: "🧺" },

  { id: "p7",  storeId: "pnp-gabs",       name: "Maize Meal 10kg",        category: "Staples",  price: 92.00, image: "🌽" },
  { id: "p8",  storeId: "pnp-gabs",       name: "Brown Bread 700g",       category: "Bakery",   price: 15.90, image: "🍞" },
  { id: "p9",  storeId: "pnp-gabs",       name: "Eggs 12 pack",           category: "Dairy",    price: 39.90, image: "🥚" },
  { id: "p10", storeId: "pnp-gabs",       name: "Cooking Oil 2L",         category: "Staples",  price: 44.90, image: "🛢️" },
  { id: "p11", storeId: "pnp-gabs",       name: "Dishwashing Liquid 750ml", category: "Household", price: 24.50, image: "🧴" },

  { id: "p12", storeId: "shoprite-gabs",  name: "Maize Meal 10kg",        category: "Staples",  price: 87.50, image: "🌽" },
  { id: "p13", storeId: "shoprite-gabs",  name: "White Bread 700g",       category: "Bakery",   price: 13.90, image: "🍞" },
  { id: "p14", storeId: "shoprite-gabs",  name: "Milk 1L",                category: "Dairy",    price: 17.50, image: "🥛" },
  { id: "p15", storeId: "shoprite-gabs",  name: "Rice 2kg",               category: "Staples",  price: 32.90, image: "🍚" },
  { id: "p16", storeId: "shoprite-gabs",  name: "Toilet Paper 10 pack",   category: "Household", price: 59.90, image: "🧻" },

  { id: "p17", storeId: "shoppers-gabs",  name: "Maize Meal 10kg",        category: "Staples",  price: 90.00, image: "🌽" },
  { id: "p18", storeId: "shoppers-gabs",  name: "Sugar 2kg",              category: "Staples",  price: 33.50, image: "🍬" },
  { id: "p19", storeId: "shoppers-gabs",  name: "Tea 500g",               category: "Beverages", price: 49.90, image: "🍵" },

  { id: "p20", storeId: "choppies-franc", name: "Maize Meal 10kg",        category: "Staples",  price: 88.90, image: "🌽" },
  { id: "p21", storeId: "choppies-franc", name: "Milk 1L",                category: "Dairy",    price: 18.50, image: "🥛" },

  { id: "p22", storeId: "pnp-franc",      name: "Maize Meal 10kg",        category: "Staples",  price: 93.00, image: "🌽" },
  { id: "p23", storeId: "pnp-franc",      name: "Eggs 12 pack",           category: "Dairy",    price: 40.50, image: "🥚" }
];
