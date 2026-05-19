import { productsData, ProductType } from "@/src/data/furniture"
import { FaStar } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";

const page = () => {
  return (
    <div className="container mx-auto py-10 px-4">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-[#272343]">Our Products</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-10">
        {productsData.map((item: ProductType) => (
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
                <p className="text-4xl md:text-5xl font-bold text-[#272343]">${item.price}</p>
                {item.oldPrice && (
                  <span className="text-gray-400 line-through text-sm mt-4 md:mt-6">
                    ${item.oldPrice}
                  </span>
                )}
              </div>

              <button className="flex items-center justify-center gap-2 bg-[#029FAE] text-white w-[90%] md:w-64 px-2 h-8 rounded-lg hover:bg-[#007580] transition font-medium mt-auto mb-4">
                Add To Cart <FaCartShopping />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default page