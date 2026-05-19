"use client";

import { Product } from "@/src/types";
import axios from "axios";
import { useState, useEffect } from "react";

const Page = () => {
  const [products, setProducts] = useState<Product[]>([]); // Siyahı üçün state
  const [title, setTitle] = useState("");         
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const API_URL = "https://fakestoreapi.com/products";

  useEffect(() => {
    const getInitialProducts = async () => {
      try {
        const res = await axios.get(`${API_URL}?limit=5`);
        setProducts(res.data);
      } catch (err) { console.log("Yükləmə xətası"); }
    };
    getInitialProducts();
  }, []);

  // 2. POST - Yeni məhsul əlavə et və SİYAHIYA SAL
  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return setMessage("Ad yazın!");
    setLoading(true);

    try {
      const res = await axios.post(API_URL, {
        title: title,
        price: Math.floor(Math.random() * 100) + 1, // Təsadüfi qiymət
        description: "Yeni əlavə edilən məhsul",
        category: "electronic",
        image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
      });

      // VİZUAL ƏLAVƏ: Serverdən gələn cavabı mövcud siyahının başına qoyuruq
      setProducts([res.data, ...products]);
      setTitle(""); // Inputu təmizlə
      setMessage("Məhsul siyahıya əlavə edildi!");
    } catch (error) {
      setMessage("POST xətası!");
    } finally {
      setLoading(false);
    }
  };

  // 3. DELETE - Siyahıdan VİZUAL SİL
  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      // VİZUAL SİL: State-dən həmin ID-li məhsulu filtr edirik
      setProducts(products.filter(p => p.id !== id));
      setMessage(`ID: ${id} silindi.`);
    } catch (err) { setMessage("Silmə xətası!"); }
  };

  // 4. PATCH - Siyahıda VİZUAL DƏYİŞ (Məsələn, adı dəyişmək)
  const handleUpdate = async (id: number) => {
    try {
      const res = await axios.patch(`${API_URL}/${id}`, { title: "New name" });
      
      // VİZUAL DƏYİŞ: State-də həmin məhsulu tapıb yeniləyirik
      setProducts(products.map(p => p.id === id ? { ...p, title: res.data.title } : p));
      setMessage(`ID: ${id} yeniləndi.`);
    } catch (err) { setMessage("Yeniləmə xətası!"); }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-8 bg-gray-50 min-h-screen mt-5">
      <h1 className="text-2xl font-bold text-center text-gray-800">Məhsul İdarəetmə Paneli</h1>

      {/* POST FORMU */}
      <form onSubmit={handlePost} className="flex gap-2 bg-white p-4 rounded-lg shadow-sm border">
        <input 
          type="text" 
          placeholder="Yeni məhsul adı..." 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 border p-2 rounded outline-none focus:ring-2 focus:ring-green-400 text-gray-700"
        />
        <button 
          type="submit" 
          disabled={loading}
          className="bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700 disabled:bg-gray-400"
        >
          {loading ? "..." : "Əlavə Et"}
        </button>
      </form>

      {message && <p className="text-center text-sm font-semibold text-blue-600 bg-blue-50 py-2 rounded">{message}</p>}

      {/* VİZUAL SİYAHI */}
      <div className="space-y-4">
        <h2 className="font-bold text-gray-700 border-b pb-2">Məhsul Siyahısı</h2>
        {products.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-gray-100 transition hover:border-blue-300">
            <div className="flex items-center gap-4">
              <span className="bg-gray-100 text-gray-500 text-xs p-2 rounded-full font-bold">ID: {item.id}</span>
              <p className="font-medium text-gray-800">{item.title}</p>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => handleUpdate(item.id)}
                className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded hover:bg-yellow-200"
              >
                Dəyiş
              </button>
              <button 
                onClick={() => handleDelete(item.id)}
                className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200"
              >
                Sil
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page;