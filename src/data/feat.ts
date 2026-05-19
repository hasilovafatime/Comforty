import { StaticImageData } from "next/image";
import white from "../assets/images/Image (3).png";
import pink from "../assets/images/Image (4).png";
import orange from "../assets/images/Image (5).png";
import white2 from "../assets/images/Image (6).png";

export interface Type {
  id: number;
  name: string;
  image: StaticImageData;
  price: number;
  oldPrice?: number; 
  status?: string;   
  statusBg?: string;
}

export const featData: Type[] = [
  {
    id: 1,
    name: "Library Stool Chair",
    price: 20,
    oldPrice: 30,
    status: "New",
    statusBg: "bg-[#01AD5A]",
    image: white
  },
  {
    id: 2,
    name: "Rose Leisure Armchair",
    price: 30,
    oldPrice: 39,
    status: "Sales",
    statusBg: "bg-[#F5813F]",
    image: pink
  },
  {
    id: 3,
    name: "Citrus Plastic Chair",
    price: 25,
    oldPrice: 35,
    image: orange
  },
  {
    id: 4,
    name: "Ivory Wooden Chair",
    price: 45,
    oldPrice: 50,
    image: white2
  }
]