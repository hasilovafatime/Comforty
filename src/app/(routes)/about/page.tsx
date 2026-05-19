
import orange from "../../../assets/images/Image.png";
import pink from "../../../assets/images/Image (1).png";

const page = () => {
  return (
    <div className="bg-[#F0F2F3] py-10 px-6 md:px-10 rounded-2xl container mx-auto h-auto lg:h-125">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10 text-center md:text-left">
        What Client Says About Us
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm">
          <p className="text-gray-500 border-l-2 border-[#029FAE] pl-4 mb-8 text-sm md:text-base">
            “Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Vivamus Sit Amet Mi Nec Massa Tincidunt Blandit Et Eu Sem. Maecenas Laoreet Ultrices Diam Dignissim Posuere.”
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-400 rounded-full overflow-hidden">
                <img src={orange.src} className="w-full h-full object-cover" alt="Client" />
              </div> 
              <div>
                <h4 className="font-bold text-gray-800 text-sm md:text-base">Kristin Watson</h4>
                <p className="text-xs md:text-sm text-gray-400">Fashion Designer</p>
              </div>
            </div>
            <span className="text-4xl md:text-5xl text-gray-100">“</span>
          </div>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm">
          <p className="text-gray-500 border-l-2 border-[#029FAE] pl-4 mb-8 text-sm md:text-base">
            “Nullam Sapien Elit, Dignissim Eu Viverra Et, Scelerisque Et Felis. Aliquam Egestas Dui Elit, Quis Tincidunt Lacus Aliquam Et. Duis Nulla Velit, Dignissim Ut Odio Ac.”
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-red-400 rounded-full overflow-hidden">
                <img src={pink.src} className="w-full h-full object-cover" alt="Client" />
              </div> 
              <div>
                <h4 className="font-bold text-gray-800 text-sm md:text-base">Esther Howard</h4>
                <p className="text-xs md:text-sm text-gray-400">Fashion Designer</p>
              </div>
            </div>
            <span className="text-4xl md:text-5xl text-gray-100">“</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default page;