import free from "../assets/images/delivery-truck.png";
import disc from "../assets/images/box.png";
import suppo from "../assets/images/24-hours.png";
import secure from "../assets/images/shield.png";
import { StaticImageData } from "next/image";

export interface Feature {
  id: number;
  title: string;
  image: StaticImageData; 
  desc: string;
}

export const featureData: Feature[] = [
  {
    id: 1,
    title: "Discount",
    image: disc, 
    desc: "Every week new sales"
  },
  {
    id: 2,
    title: "Free Delivery",
    image: free,
    desc: "100% Free for all orders"
  },
  {
    id: 3,
    title: "Great Support 24/7",
    image: suppo,
    desc: "We care your experiences"
  },
  {
    id: 4,
    title: "Secure Payment",
    image: secure,
    desc: "100% Secure Payment Method"
  }
];