import { useState } from 'react';

// Props: id, emoji, name, price, badge, onAddToCart
function ProductCard({ emoji, name, price, badge, onAddToCart }) {

  // Bu karta sevimlilarga qo'shilganmi? — lokal State
  const [liked, setLiked] = useState(false);

  // Savatga qo'shilganmi?
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);        // karta holati o'zgardi
    onAddToCart();         // App.jsx dagi savatni yangilaydi
    setTimeout(() => setAdded(false), 2000); // 2 soniyadan keyin qaytadi
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
      {/*
        rounded-2xl    → katta yumaloq burchak
        overflow-hidden → ichidan chiqmaydi
        hover:shadow-xl → hover'da katta soya
        group          → ichidagi elementlarga hover berish uchun
      */}

      {/* Mahsulot rasmi zona */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-8 flex items-center justify-center relative h-48">

        {/* Emoji/rasm */}
        <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
          {/*
            group-hover:scale-110 → ota element hover'da bu 110%ga kattaroq!
            (group class ota elementda bo'lishi kerak)
          */}
          {emoji}
        </span>

        {/* Badge (Yangi / Chegirma) */}
        {badge && (
          <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-black px-3 py-1 rounded-full">
            {badge}
          </span>
        )}

        {/* Sevimli tugma */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-3 right-3 text-2xl transition-transform hover:scale-125"
        >
          {liked ? '❤️' : '🤍'}
          {/* liked true bo'lsa qizil yurak, aks holda oq */}
        </button>
      </div>

      {/* Mahsulot ma'lumotlari */}
      <div className="p-5">

        <h3 className="font-bold text-slate-800 text-lg mb-1">{name}</h3>

        <p className="text-orange-500 font-black text-xl mb-4">{price}</p>

        {/* Savatga qo'shish tugmasi — added State ga qarab o'zgaradi */}
        <button
          onClick={handleAddToCart}
          className={`
            w-full py-3 rounded-xl font-bold text-sm transition-all duration-200
            ${added
              ? 'bg-green-500 text-white'     // qo'shilganda yashil
              : 'bg-slate-800 hover:bg-orange-500 text-white'  // oddiy holat
            }
          `}
        >
          {added ? '✅ Savatga qo\'shildi!' : '🛒 Savatga qo\'sh'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;