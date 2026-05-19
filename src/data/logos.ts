import { StaticImageData } from "next/image";
import zap from "../assets/images/Logo (1).png";
import pipe from "../assets/images/Logo (2).png";
import cib from "../assets/images/Logo (3).png";
import red from "../assets/images/Logo (4).png";
import toast from "../assets/images/Logo (5).png";
import  panda from "../assets/images/Logo (6).png";
import maz from "../assets/images/Logo (7).png";

export interface Logos {
  id: number;
  image: StaticImageData; 

}
export const imageData=[
{
    id: 1,
    image: zap, 
  },
  {
    id: 2,
    image: pipe,
  },
  {
    id: 3,
    image: cib,
  },
  {
    id: 4,
    image: red,
  },
  {
    id: 5,
    image: toast,
  },
  {
    id: 6,
    image: panda,
  },
  {
    id: 7,
    image: maz,
  }
 
];