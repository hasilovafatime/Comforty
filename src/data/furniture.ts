import { StaticImageData } from "next/image";
import white from "../assets/images/Image (3).png";
import pink from "../assets/images/Image (4).png";
import orange from "../assets/images/Image (5).png";
import white2 from "../assets/images/Image (6).png";
import wood from "../assets/images/Image (7).png";
import grey from "../assets/images/Image (8).png";
import black from "../assets/images/Image (9).png";
import wood2 from "../assets/images/Image (2).png";

export interface ProductType {
  id: number;
  name: string;
  image: StaticImageData;
  price: number;
  oldPrice?: number; 
  status?: string;   
  statusBg?: string;
}

export const productsData: ProductType[] = [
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
  },
  {
    id: 5,
    name: "Modern Swivel Chair",
    price: 55,
    oldPrice: 70,
    status: "New",
    statusBg: "bg-[#01AD5A]",
    image: wood
  },
  {
    id: 6,
    name: "Grey Fabric Stool",
    price: 18,
    oldPrice: 25,
    status: "Sales",
    statusBg: "bg-[#F5813F]",
    image: grey
  },
  {
    id: 7,
    name: "Classic Office Chair",
    price: 70,
    oldPrice: 95,
    image: black
  },
  {
    id: 8,
    name: "Classic Wooden Chair",
    price: 40,
    oldPrice: 60,
    image: wood2
  }
];