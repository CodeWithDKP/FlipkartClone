import { createContext, useContext } from "react";

// ✅ Import images from assets (adjust paths as per your folder)
import GalaxyS24 from "../assets/products/galaxys245g.webp";
import Refriger from "../assets/products/refriger.webp";
import WashMision from "../assets/products/washmision.webp";
import MicrowaveOvens from "../assets/products/microwaveOvens.webp";
import iPhone14 from "../assets/products/iphone14.webp";
import iPhone16Pro from "../assets/products/iphone16pro.webp";
import GooglePixel9 from "../assets/products/googlepixel9.webp";
import MotoG965G from "../assets/products/motog965g.webp";
import Vivo from "../assets/products/vivo.webp";
import SamsungPhone from "../assets/products/samsung.webp";
import TV from "../assets/products/tv.webp";
import Fan from "../assets/products/fan.webp";
import AC from "../assets/products/AC.webp";
import HotWater from "../assets/products/hotwater.webp";
import Mixer from "../assets/products/mix.webp";
import Birds from "../assets/products/birds.webp";

// ✅ Replace "image" strings with actual imports
const products = [
  {
    id: 1,
    name: "Samsung Galaxy S24 5G",
    description: "Snapdragon (Amber Yellow, 128 GB)",
    price: 39999,
    oldPrice: 74999,
    discount: "46% off",
    exchangeOffer: "Upto ₹26,900 Off on Exchange",
    rating: 4.6,
    reviews: "8,126 Ratings & 441 Reviews",
    features: [
      "8 GB RAM | 128 GB ROM",
      "15.75 cm (6.2 inch) Full HD+ Display",
      "50MP + 12MP | 12MP Front Camera",
      "4000 mAh Battery",
      "8 Gen 3 Processor",
      "1 Year Manufacturer Warranty"
    ],
    image: GalaxyS24
  },
  {
    id: 2,
    name: "Refrigerator",
    description: "Double Door, 260L Capacity",
    price: 24999,
    oldPrice: 34999,
    discount: "29% off",
    exchangeOffer: "Upto ₹8,000 Off on Exchange",
    rating: 4.3,
    reviews: "2,452 Ratings & 321 Reviews",
    features: [
      "Frost Free, Double Door",
      "260L Capacity",
      "3 Star Energy Rating",
      "Toughened Glass Shelves",
      "1 Year Comprehensive Warranty"
    ],
    image: Refriger
  },
  {
    id: 3,
    name: "Washing Machine",
    description: "Front Load, 7kg Capacity",
    price: 19999,
    oldPrice: 27999,
    discount: "28% off",
    exchangeOffer: "Upto ₹6,500 Off on Exchange",
    rating: 4.2,
    reviews: "1,963 Ratings & 212 Reviews",
    features: [
      "7 kg Capacity",
      "1200 RPM Spin Speed",
      "Inverter Direct Drive Motor",
      "15 Wash Programs",
      "2 Year Warranty on Product, 10 Years on Motor"
    ],
    image: WashMision
  },
  {
    id: 4,
    name: "Microwave Oven",
    description: "Convection, 25L",
    price: 10999,
    oldPrice: 14999,
    discount: "27% off",
    exchangeOffer: "Upto ₹2,000 Off on Exchange",
    rating: 4.4,
    reviews: "4,312 Ratings & 389 Reviews",
    features: [
      "25L Capacity",
      "Convection & Grill Mode",
      "Touch Control",
      "Auto Cook Menu",
      "1 Year Warranty"
    ],
    image: MicrowaveOvens
  },
  {
    id: 5,
    name: "iPhone 14",
    description: "128 GB, Midnight Black",
    price: 69999,
    oldPrice: 79999,
    discount: "13% off",
    exchangeOffer: "Upto ₹20,000 Off on Exchange",
    rating: 4.7,
    reviews: "15,321 Ratings & 1,256 Reviews",
    features: [
      "128 GB ROM",
      "6.1 inch Super Retina XDR Display",
      "12MP + 12MP Dual Camera | 12MP Front Camera",
      "A15 Bionic Chip",
      "1 Year Manufacturer Warranty"
    ],
    image: iPhone14
  },
  {
    id: 6,
    name: "iPhone 16 Pro",
    description: "256 GB, Titanium Grey",
    price: 119999,
    oldPrice: 129999,
    discount: "8% off",
    exchangeOffer: "Upto ₹30,000 Off on Exchange",
    rating: 4.8,
    reviews: "6,845 Ratings & 742 Reviews",
    features: [
      "256 GB ROM",
      "6.3 inch Super Retina XDR Display",
      "48MP + 12MP + 12MP Cameras | 12MP Front Camera",
      "A18 Pro Chip",
      "1 Year Manufacturer Warranty"
    ],
    image: iPhone16Pro
  },
  {
    id: 7,
    name: "Google Pixel 9",
    description: "128 GB, Stormy Black",
    price: 69999,
    oldPrice: 74999,
    discount: "7% off",
    exchangeOffer: "Upto ₹18,000 Off on Exchange",
    rating: 4.6,
    reviews: "3,512 Ratings & 298 Reviews",
    features: [
      "128 GB ROM",
      "6.3 inch Full HD+ Display",
      "50MP + 48MP | 10.5MP Front Camera",
      "Google Tensor G4 Chip",
      "1 Year Manufacturer Warranty"
    ],
    image: GooglePixel9
  },
  {
    id: 8,
    name: "Moto G965G",
    description: "128 GB, Blue",
    price: 22999,
    oldPrice: 26999,
    discount: "15% off",
    exchangeOffer: "Upto ₹10,000 Off on Exchange",
    rating: 4.3,
    reviews: "2,174 Ratings & 201 Reviews",
    features: [
      "6 GB RAM | 128 GB ROM",
      "6.6 inch Full HD+ Display",
      "64MP + 8MP + 2MP Cameras | 32MP Front Camera",
      "Snapdragon 7 Gen 1 Processor",
      "5000 mAh Battery",
      "1 Year Manufacturer Warranty"
    ],
    image: MotoG965G
  },
  {
    id: 9,
    name: "Vivo Smartphone",
    description: "128 GB, Pearl White",
    price: 25999,
    oldPrice: 29999,
    discount: "13% off",
    exchangeOffer: "Upto ₹12,000 Off on Exchange",
    rating: 4.4,
    reviews: "2,865 Ratings & 276 Reviews",
    features: [
      "8 GB RAM | 128 GB ROM",
      "6.5 inch Full HD+ Display",
      "64MP + 12MP + 2MP Cameras | 32MP Front Camera",
      "MediaTek Dimensity Processor",
      "4500 mAh Battery",
      "1 Year Manufacturer Warranty"
    ],
    image: Vivo
  },
  {
    id: 10,
    name: "Samsung Smartphone",
    description: "128 GB, Black",
    price: 34999,
    oldPrice: 39999,
    discount: "12% off",
    exchangeOffer: "Upto ₹15,000 Off on Exchange",
    rating: 4.5,
    reviews: "4,201 Ratings & 385 Reviews",
    features: [
      "8 GB RAM | 128 GB ROM",
      "6.7 inch AMOLED Display",
      "108MP + 12MP + 8MP Cameras | 32MP Front Camera",
      "Snapdragon Processor",
      "5000 mAh Battery",
      "1 Year Manufacturer Warranty"
    ],
    image: SamsungPhone
  },
  {
    id: 11,
    name: "LED TV",
    description: "43 inch Full HD Smart TV",
    price: 27999,
    oldPrice: 34999,
    discount: "20% off",
    exchangeOffer: "Upto ₹5,000 Off on Exchange",
    rating: 4.5,
    reviews: "3,754 Ratings & 290 Reviews",
    features: [
      "43 inch Full HD Display",
      "Smart TV with Built-in Apps",
      "Dolby Audio",
      "Wi-Fi & Bluetooth Connectivity",
      "1 Year Warranty"
    ],
    image: TV
  },
  {
    id: 12,
    name: "Ceiling Fan",
    description: "1200 mm, Energy Efficient",
    price: 1999,
    oldPrice: 2999,
    discount: "33% off",
    exchangeOffer: "Upto ₹500 Off on Exchange",
    rating: 4.1,
    reviews: "1,142 Ratings & 87 Reviews",
    features: [
      "1200 mm Sweep",
      "Energy Efficient Motor",
      "High Air Delivery",
      "3 Blades",
      "2 Year Warranty"
    ],
    image: Fan
  },
  {
    id: 13,
    name: "Air Conditioner",
    description: "1.5 Ton, 5 Star Split AC",
    price: 39999,
    oldPrice: 45999,
    discount: "13% off",
    exchangeOffer: "Upto ₹8,000 Off on Exchange",
    rating: 4.6,
    reviews: "2,865 Ratings & 342 Reviews",
    features: [
      "1.5 Ton Capacity",
      "5 Star Energy Rating",
      "Copper Condenser",
      "Turbo Cooling",
      "1 Year Comprehensive Warranty"
    ],
    image: AC
  },
  {
    id: 14,
    name: "Hot Water Geyser",
    description: "15L Storage, Instant Heating",
    price: 7999,
    oldPrice: 9999,
    discount: "20% off",
    exchangeOffer: "Upto ₹2,000 Off on Exchange",
    rating: 4.3,
    reviews: "1,652 Ratings & 142 Reviews",
    features: [
      "15L Storage Capacity",
      "Instant Heating Technology",
      "Pressure & Temperature Control",
      "5 Star Energy Rating",
      "2 Year Warranty"
    ],
    image: HotWater
  },
  {
    id: 15,
    name: "Mixer Grinder",
    description: "750W, 3 Jars",
    price: 4999,
    oldPrice: 6499,
    discount: "23% off",
    exchangeOffer: "Upto ₹1,000 Off on Exchange",
    rating: 4.2,
    reviews: "2,010 Ratings & 175 Reviews",
    features: [
      "750W Powerful Motor",
      "3 Stainless Steel Jars",
      "Multi-function Blades",
      "Overload Protection",
      "2 Year Warranty"
    ],
    image: Mixer
  },
  {
    id: 16,
    name: "Bird Decorative Item",
    description: "Handcrafted Showpiece",
    price: 1499,
    oldPrice: 1999,
    discount: "25% off",
    exchangeOffer: "Not Applicable",
    rating: 4.0,
    reviews: "643 Ratings & 51 Reviews",
    features: [
      "Handcrafted Wooden Design",
      "Lightweight & Durable",
      "Ideal for Home Decor",
      "Eco-friendly Material",
      "Made in India"
    ],
    image: Birds
  }
];

// ✅ Create Context
const ProductContext = createContext();

// ✅ Provider
export function ProductProvider({ children }) {
  return (
    <ProductContext.Provider value={{ products }}>
      {children}
    </ProductContext.Provider>
  );
}

// ✅ Custom Hook for easy use
export function useProducts() {
  return useContext(ProductContext);
}
