// Import local images
import towel1 from '../assests/towel1.jpg';
import towel2 from '../assests/towel2.jpg';
import towel3 from '../assests/towel3.jpg';
import towel4 from '../assests/towel4.jpg';
import towel5 from '../assests/towel5.jpg';
import towel6 from '../assests/towel6.jpg';
import towel7 from '../assests/towel7.jpg';
import towel8 from '../assests/towel8.jpg';
import towel9 from '../assests/towel9.jpg';
import towel10 from '../assests/towel10.jpg';
import towel11 from '../assests/towel11.jpg';
import towel12 from '../assests/towel12.jpg';
import towel13 from '../assests/towel13.jpg';
import shirt1 from '../assests/shirt1.jpg';
import shirt2 from '../assests/shirt2.jpg';
import shirt3 from '../assests/shirt3.jpg';
import shirt4 from '../assests/shirt4.jpg';
import shirt6 from '../assests/shirt6.jpg';
import shirt7 from '../assests/shirt7.jpg';
import shirt8 from '../assests/shirt8.jpg';
import shirt9 from '../assests/shirt9.jpg';
import shirt10 from '../assests/shirt10.jpg';
import shirt11 from '../assests/shirt11.jpg';
import shirt12 from '../assests/shirt12.jpg';

export const products = [
  // Towels Category
  {
    id: 1,
    name: "Premium Cotton Bath Towel",
    category: "towels",
    subcategory: "bath",
    price: 599,
    originalPrice: 799,
    rating: 4.5,
    reviews: 234,
    description: "Ultra-soft 100% premium cotton bath towel with excellent absorbency. Perfect for everyday use.",
    features: ["100% Cotton", "Highly Absorbent", "Quick Dry", "Machine Washable"],
    sizes: ["Standard", "Large"],
    colors: ["White", "Blue", "Pink", "Grey"],
    inStock: true,
    image: towel1
  },
  {
    id: 2,
    name: "Luxury Hand Towel Set",
    category: "towels",
    subcategory: "hand",
    price: 399,
    originalPrice: 549,
    rating: 4.7,
    reviews: 189,
    description: "Set of 3 premium hand towels made from Egyptian cotton. Perfect for bathroom and kitchen.",
    features: ["Egyptian Cotton", "Set of 3", "Soft & Durable", "Fade Resistant"],
    sizes: ["Standard"],
    colors: ["White", "Beige", "Navy", "Mint"],
    inStock: true,
    image: towel2
  },
  {
    id: 3,
    name: "Designer Beach Towel",
    category: "towels",
    subcategory: "beach",
    price: 899,
    originalPrice: 1199,
    rating: 4.8,
    reviews: 156,
    description: "Extra large beach towel with vibrant prints. Sand-resistant and quick-drying fabric.",
    features: ["Extra Large", "Sand Resistant", "Vibrant Colors", "UV Protection"],
    sizes: ["Large"],
    colors: ["Tropical", "Ocean Blue", "Sunset Orange"],
    inStock: true,
    image: towel3
  },
  {
    id: 4,
    name: "Bamboo Face Towel Pack",
    category: "towels",
    subcategory: "face",
    price: 299,
    originalPrice: 399,
    rating: 4.6,
    reviews: 298,
    description: "Eco-friendly bamboo face towels. Set of 6, naturally antibacterial and gentle on skin.",
    features: ["Bamboo Fiber", "Antibacterial", "Pack of 6", "Eco-Friendly"],
    sizes: ["Standard"],
    colors: ["Natural", "White", "Cream"],
    inStock: true,
    image: towel4
  },
  {
    id: 5,
    name: "Gym Sports Towel",
    category: "towels",
    subcategory: "sports",
    price: 349,
    originalPrice: 499,
    rating: 4.4,
    reviews: 167,
    description: "Lightweight microfiber sports towel. Perfect for gym, yoga, and outdoor activities.",
    features: ["Microfiber", "Lightweight", "Quick Dry", "Compact"],
    sizes: ["Medium"],
    colors: ["Black", "Red", "Blue", "Green"],
    inStock: true,
    image: towel5
  },

  // Kids Clothing Category
  {
    id: 6,
    name: "Kids Cotton T-Shirt",
    category: "kids",
    subcategory: "tops",
    price: 299,
    originalPrice: 449,
    rating: 4.6,
    reviews: 345,
    description: "Comfortable 100% cotton t-shirt for kids. Soft fabric with fun prints and designs.",
    features: ["100% Cotton", "Breathable", "Colorfast", "Easy Care"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Red", "Blue", "Yellow", "Green", "Pink"],
    inStock: true,
    image: shirt1
  },
  {
    id: 7,
    name: "Girls Party Dress",
    category: "kids",
    subcategory: "dresses",
    price: 899,
    originalPrice: 1299,
    rating: 4.8,
    reviews: 278,
    description: "Beautiful party dress for girls with elegant design. Perfect for special occasions.",
    features: ["Premium Fabric", "Elegant Design", "Comfortable Fit", "Machine Washable"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: ["Pink", "Purple", "White", "Peach"],
    inStock: true,
    image: shirt2
  },
  {
    id: 8,
    name: "Boys Casual Shorts",
    category: "kids",
    subcategory: "bottoms",
    price: 399,
    originalPrice: 599,
    rating: 4.5,
    reviews: 421,
    description: "Comfortable casual shorts for boys. Perfect for summer and active play.",
    features: ["Cotton Blend", "Elastic Waist", "Multiple Pockets", "Durable"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Navy", "Khaki", "Grey", "Olive"],
    inStock: true,
    image: shirt3
  },
  {
    id: 9,
    name: "Kids Night Suit Set",
    category: "kids",
    subcategory: "nightwear",
    price: 649,
    originalPrice: 899,
    rating: 4.7,
    reviews: 312,
    description: "Cozy nightwear set for kids. Soft cotton fabric for comfortable sleep.",
    features: ["Soft Cotton", "2-Piece Set", "Comfortable", "Fun Prints"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Blue", "Pink", "Yellow", "Purple"],
    inStock: true,
    image: shirt4
  },
  {
    id: 10,
    name: "Kids Winter Jacket",
    category: "kids",
    subcategory: "outerwear",
    price: 1299,
    originalPrice: 1799,
    rating: 4.9,
    reviews: 198,
    description: "Warm winter jacket for kids. Water-resistant with soft inner lining.",
    features: ["Water Resistant", "Warm Lining", "Hooded", "Zipper Closure"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Black", "Red", "Navy", "Pink"],
    inStock: true,
    image: shirt6
  },
  {
    id: 11,
    name: "Baby Romper Set",
    category: "kids",
    subcategory: "baby",
    price: 549,
    originalPrice: 749,
    rating: 4.8,
    reviews: 267,
    description: "Adorable romper set for babies. Soft and gentle on sensitive skin.",
    features: ["Soft Fabric", "Easy Snap Buttons", "Gentle on Skin", "Pack of 3"],
    sizes: ["0-6M", "6-12M", "12-18M"],
    colors: ["Multicolor", "Pastels", "Neutral"],
    inStock: true,
    image: shirt7
  },
  {
    id: 12,
    name: "Girls Leggings Set",
    category: "kids",
    subcategory: "bottoms",
    price: 449,
    originalPrice: 649,
    rating: 4.6,
    reviews: 389,
    description: "Comfortable cotton leggings for girls. Set of 3 in different colors.",
    features: ["Stretchable", "Soft Cotton", "Pack of 3", "No Fade"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: ["Black", "Pink", "White", "Navy"],
    inStock: true,
    image: shirt8
  },

  // Additional Towel Products
  {
    id: 13,
    name: "Hotel Collection Towel Set",
    category: "towels",
    subcategory: "bath",
    price: 1499,
    originalPrice: 2199,
    rating: 4.9,
    reviews: 143,
    description: "Premium hotel collection towel set. Includes 2 bath towels, 2 hand towels, and 2 face towels.",
    features: ["6-Piece Set", "Premium Quality", "Plush & Absorbent", "Gift Boxed"],
    sizes: ["Standard"],
    colors: ["White", "Ivory", "Grey"],
    inStock: true,
    image: towel13
  },
  {
    id: 14,
    name: "Kids Hooded Towel",
    category: "towels",
    subcategory: "kids",
    price: 699,
    originalPrice: 899,
    rating: 4.7,
    reviews: 234,
    description: "Fun hooded towel for kids. Soft cotton with cute animal designs.",
    features: ["Hooded Design", "Soft Cotton", "Fun Characters", "Perfect for Bath Time"],
    sizes: ["One Size"],
    colors: ["Unicorn", "Dinosaur", "Shark", "Princess"],
    inStock: true,
    image: towel1
  },
  {
    id: 15,
    name: "Kitchen Towel Set",
    category: "towels",
    subcategory: "kitchen",
    price: 349,
    originalPrice: 499,
    rating: 4.5,
    reviews: 456,
    description: "Absorbent kitchen towels. Set of 6, perfect for daily kitchen use.",
    features: ["Lint Free", "Highly Absorbent", "Pack of 6", "Machine Washable"],
    sizes: ["Standard"],
    colors: ["Multicolor", "White", "Striped"],
    inStock: true,
    image: towel2
  },

  // More Kids Clothing
  {
    id: 16,
    name: "Boys Formal Shirt",
    category: "kids",
    subcategory: "tops",
    price: 599,
    originalPrice: 849,
    rating: 4.6,
    reviews: 178,
    description: "Smart formal shirt for boys. Perfect for school and special occasions.",
    features: ["Wrinkle Resistant", "Comfortable Fit", "Easy Care", "Premium Fabric"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["White", "Light Blue", "Pink", "Cream"],
    inStock: true,
    image: shirt9
  },
  {
    id: 17,
    name: "Girls Ethnic Wear",
    category: "kids",
    subcategory: "ethnic",
    price: 1199,
    originalPrice: 1699,
    rating: 4.8,
    reviews: 156,
    description: "Beautiful ethnic wear for girls. Traditional design with modern comfort.",
    features: ["Traditional Design", "Comfortable Fabric", "Elegant Look", "Festival Special"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: ["Pink", "Blue", "Red", "Golden"],
    inStock: true,
    image: shirt10
  },
  {
    id: 18,
    name: "Kids Sports Track Suit",
    category: "kids",
    subcategory: "sportswear",
    price: 899,
    originalPrice: 1299,
    rating: 4.7,
    reviews: 289,
    description: "Comfortable sports tracksuit for kids. Perfect for sports and outdoor activities.",
    features: ["Breathable Fabric", "2-Piece Set", "Elastic Waist", "Multiple Colors"],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Black", "Navy", "Red", "Grey"],
    inStock: true,
    image: shirt11
  },
  {
    id: 19,
    name: "Baby Soft Blanket",
    category: "kids",
    subcategory: "baby",
    price: 799,
    originalPrice: 1099,
    rating: 4.9,
    reviews: 445,
    description: "Ultra-soft blanket for babies. Gentle on sensitive skin, perfect for all seasons.",
    features: ["Super Soft", "Hypoallergenic", "Lightweight", "Machine Washable"],
    sizes: ["Standard"],
    colors: ["Pink", "Blue", "Yellow", "White"],
    inStock: true,
    image: shirt12
  },
  {
    id: 20,
    name: "Kids Denim Jacket",
    category: "kids",
    subcategory: "outerwear",
    price: 1099,
    originalPrice: 1599,
    rating: 4.6,
    reviews: 201,
    description: "Stylish denim jacket for kids. Classic design with comfortable fit.",
    features: ["Premium Denim", "Classic Style", "Durable", "Comfortable Fit"],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Blue", "Black", "Light Blue"],
    inStock: true,
    image: shirt1
  }
];
