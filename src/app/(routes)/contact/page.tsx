

const page = () => {
  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold mb-8 text-center">Contact Us</h1>
      
      <form className="flex flex-col gap-4">
        <input 
          type="text" 
          placeholder="Name" 
          className="border border-gray-300 p-3 rounded-md outline-none focus:border-[#029FAE]" 
        />
        <input 
          type="email" 
          placeholder="Email" 
          className="border border-gray-300 p-3 rounded-md outline-none focus:border-[#029FAE]" 
        />
        <textarea 
          placeholder="Message" 
          rows={4} 
          className="border border-gray-300 p-3 rounded-md outline-none focus:border-[#029FAE] resize-none"
        ></textarea>
        
       
        <button className="bg-[#029FAE] text-white py-3 rounded-md w-full md:w-72 md:ml-30 font-medium hover:bg-[#027a85] transition">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default page;