
import { FaFacebook, FaTwitter, FaInstagram, FaPinterest, FaYoutube } from "react-icons/fa";
import paypal from "../assets/images/Logos.png";

const Footer = () => {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-200">
      <div className="container mx-auto px-4 lg:px-20">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-[#029FAE] p-2 rounded-lg text-white">
                <span className="text-xl font-bold">C</span>
              </div>
              <span className="text-2xl font-bold text-[#272343]">Comforty</span>
            </div>
            <p className="text-gray-500 leading-relaxed">
              Vivamus tristique odio sit amet velit semper, eu posuere turpis interdum. 
              Cras egestas purus.
            </p>
            <div className="flex gap-4 text-gray-400">
              <FaFacebook className="hover:text-[#029FAE] cursor-pointer transition text-xl" />
              <FaTwitter className="hover:text-[#029FAE] cursor-pointer transition text-xl" />
              <FaInstagram className="hover:text-[#029FAE] cursor-pointer transition text-xl" />
              <FaPinterest className="hover:text-[#029FAE] cursor-pointer transition text-xl" />
              <FaYoutube className="hover:text-[#029FAE] cursor-pointer transition text-xl" />
            </div>
          </div>

          <div>
            <h4 className="text-gray-400 font-medium uppercase tracking-wider mb-6">Category</h4>
            <ul className="flex flex-col gap-3 text-[#272343]">
              <li className="hover:text-[#029FAE] cursor-pointer transition">Sofa</li>
              <li className="hover:text-[#029FAE] cursor-pointer transition">Armchair</li>
              <li className="hover:text-[#029FAE] cursor-pointer transition">Wing Chair</li>
              <li className="hover:text-[#029FAE]   cursor-pointer transition">Desk Chair</li>
              <li className="hover:text-[#029FAE] cursor-pointer transition">Wooden Chair</li>
              <li className="hover:text-[#029FAE] cursor-pointer transition">Park Bench</li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-400 font-medium uppercase tracking-wider mb-6">Support</h4>
            <ul className="flex flex-col gap-3 text-[#272343]">
              <li className="hover:text-[#029FAE] cursor-pointer transition">Help & Support</li>
              <li className="hover:text-[#029FAE] cursor-pointer transition">Terms & Conditions</li>
              <li className="hover:text-[#029FAE] cursor-pointer transition">Privacy Policy</li>
              <li className="hover:text-[#029FAE] cursor-pointer transition">Help</li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-400 font-medium uppercase tracking-wider mb-6">Newsletter</h4>
            <div className="flex gap-2 mb-4">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white border border-gray-200 rounded-lg px-4 py-3 w-full outline-none focus:border-[#029FAE]"
              />
              <button className="bg-[#029FAE] text-white px-6 py-3 rounded-lg hover:bg-[#007580] transition">
                Subscribe
              </button>
            </div>
            <p className="text-gray-500 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam tincidunt erat enim.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            @ {new Date().getFullYear()} - Blogy - Designed & Developed by <span className="text-[#272343]">Zakirsoft</span>
          </p>
          <div className="flex items-center gap-4 grayscale opacity-60">
            <img src={paypal.src} className="w-48"/>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;