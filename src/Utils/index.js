import { bannerImageOne,bannerImageTwo,bannerImageThree,bannerImageFour,bannerImageFive,bannerImageSix } from "./constant";
import { FaBoxOpen, FaHome, FaStore, FaThList } from "react-icons/fa";
export const bannerList = [
  {
    id: 1,
    image: bannerImageOne,
    title: "Home Comfort",
    subtitle: "Living Room",
    description: "Upgrade your space with cozy and stylish sofas",
  },
  {
    id: 2,
    image: bannerImageTwo,
    title: "Entertainment Hub",
    subtitle: "Smart TV",
    description: "Experience the latest in home entertainment",
  },
  {
    id: 3,
    image: bannerImageThree,
    title: "Playful Picks",
    subtitle: "Kids' Clothing",
    description: "Bright and fun styles for kids, up to 20% off",
  },
  {
    id: 4,
    image: bannerImageFour,
    title: "Tech Trends",
    subtitle: "Gadgets & Accessories",
    description: "Discover the newest innovations in personal electronics",
  },
  {
    id: 5,
    image: bannerImageFive,
    title: "Kitchen Essentials",
    subtitle: "Cookware & Appliances",
    description: "Cook like a pro with high-quality kitchen gadgets",
  },
  {
    id: 6,
    image: bannerImageSix,
    title: "Active Lifestyle",
    subtitle: "Fitness & Sportswear",
    description: "Gear up for your next workout with performance wear",
  },

];

export const adminNavigation = [
  {name:"DashBoard",
   href:"/admin",
   icon: FaHome,
   current: true
  },{
   name:"Products",
   href:"/admin/products",
   icon: FaBoxOpen
  },{
   name:"Categories",
   href:"/admin/categories",
   icon: FaThList
   
  },{
   name:"Sellers",
   href:"/admin/sellers",
   icon: FaStore
  }
]