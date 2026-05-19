import { FaCartShopping } from "react-icons/fa6";
import product from "../assets/images/Product Image.png";

import { Feature, featureData } from "../data/features";
import { imageData, Logos } from "../data/logos";
import { FaArrowLeft, FaArrowRight, FaStar } from "react-icons/fa";
import { featData, Type } from "../data/feat";

const Hero = () => {
  return (
    <div className="w-full">
      <div className="container mx-auto h-auto lg:h-137.5 rounded-2xl grid grid-cols-1 lg:grid-cols-2" style={{backgroundColor:'rgba(240, 242, 243, 1)'}}>
        <div className="text px-6 py-10 lg:pl-35 lg:pt-25 w-full lg:w-162.5 text-center lg:text-left">
          <h4 style={{color:'rgba(39, 35, 67, 1)', fontSize:'23px'}}>Welcome To Chairy</h4>
          <h1 style={{color:'rgba(39, 35, 67, 1)', fontSize:'55px', fontWeight:'bold'}} className="leading-tight sm:text-xl">
            Best Furniture Collection for your interior.
          </h1>
          <button className="bg-[#029FAE] text-white px-6 py-2 rounded-lg font-medium mt-5">Shop now →</button>
        </div>
        <div className="flex justify-center items-center p-6 lg:p-10">
          <div className="relative w-full max-w-80">
            <img 
              src={product.src} 
              alt="Product" 
              className="w-full h-auto object-contain z-10 relative drop-shadow-2xl" 
            />
            <div className="absolute top-0 right-0 bg-white rounded-full w-20 h-20 flex flex-col items-center justify-center shadow-lg z-20">
              <span className="text-[#F05C52] font-bold text-xl">54%</span>
              <span className="text-gray-400 text-[10px] uppercase">Discount</span>
            </div>
          </div>
        </div>
      </div>

      <div className="feature-container mx-auto px-4 lg:px-20 py-10">
        <div className="bg-white shadow-xl rounded-2xl p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureData.map((item: Feature) => (
            <div key={item.id} className="flex items-center gap-4">
              <div className="shrink-0 w-12 h-12">
                <img src={item.image.src} className="w-full h-full object-contain" alt="" />
              </div>
              <div className="flex flex-col">
                <h6 className="text-[#272343] font-bold text-lg leading-tight">{item.title}</h6>
                <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="brand-container flex flex-wrap items-center justify-center lg:justify-between gap-8 py-12 px-4 lg:px-20">
        {imageData.map((item: Logos) => (
          <div key={item.id} className="flex items-center">
            <div className="h-12 lg:h-20 w-auto">
              <img 
                src={item.image.src} 
                className="w-full h-full object-contain opacity-60 hover:opacity-100 transition-opacity" 
              />
            </div>
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="all flex justify-between items-center mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#272343]">Featured Products</h2>
          <div className="flex gap-2">
            <button className="flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-[#029FAE] text-white rounded-full hover:bg-[#007580] transition shadow-md">
              <FaArrowLeft className="text-sm" />
            </button>
            <button className="flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-[#F0F2F3] text-black rounded-full hover:bg-gray-200 transition shadow-md">
              <FaArrowRight className="text-sm" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {featData.map((item: Type) => (
            <div className="card w-full h-125 border border-neutral-300 rounded-xl shadow-sm mt-5 mx-auto" key={item.id}>
              <div className="imgcon w-full h-80 rounded-xl overflow-hidden flex items-center justify-center relative">
                {item.status && (
                  <span className={`absolute top-4 left-4 text-white text-xs px-3 py-1 mt-3 rounded z-10 ${item.statusBg}`}>
                    {item.status}
                  </span>
                )}
                <img 
                  src={item.image.src} 
                  alt={item.name} 
                  className="w-full h-full object-contain" 
                />
              </div>

              <div className="card-body mt-1 ps-5 flex flex-col gap-1.5">
                <div className="star flex gap-1 text-yellow-400">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                </div>
                
                <h5 className="text-[#272343] text-lg font-medium">{item.name}</h5>
                
                <div className="flex items-center gap-2 mt-2">
                  <p className="text-5xl font-bold text-[#272343]">${item.price}</p>
                  {item.oldPrice && (
                    <span className="text-gray-400 line-through text-sm mt-6">
                      ${item.oldPrice}
                    </span>
                  )}
                </div>

                <button className="flex items-center justify-center gap-2 bg-[#029FAE] text-white w-[90%] px-2 h-8 rounded-lg hover:bg-[#007580] transition font-medium mt-2">
                  Add To Cart <FaCartShopping />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;