import { useState } from 'react';

function Navbar({ siteName, cartCount }) {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-slate-900 sticky top-0 z-50 shadow-lg">
      {/*
        bg-slate-900  → to'q ko'k-kulrang fon
        sticky top-0  → scroll qilganda ustida qolib ketsin
        z-50          → boshqa elementlardan ustida (z-index: 50)
        shadow-lg     → katta soya (pastdan ko'rinsin)
      */}

      <div className="max-w-6xl mx-auto px-4">
        {/*
          max-w-6xl  → kenglik maksimum 1152px
          mx-auto    → margin: auto (markazda)
          px-4       → padding chap-o'ng 16px
        */}

        <div className="flex items-center justify-between h-16">
          {/* h-16 → balandlik 64px */}

          {/* --- LOGO --- */}
          <div className="text-white font-black text-2xl">
            {/*
              font-black → eng qalin matn (font-weight: 900)
              text-2xl   → 1.5rem katta matn
            */}
            {siteName}
            {/* ↑ Props dan kelgan sayt nomi */}
          </div>

          {/* --- LINKLAR (faqat katta ekranda) --- */}
          <div className="hidden md:flex items-center gap-8">
            {/*
              hidden     → telefonda ko'rinmaydi
              md:flex    → tablet va kattaroqda flex bo'ladi
              gap-8      → linklar orasida 32px
            */}
            {['Bosh sahifa', 'Mahsulotlar', 'Aksiya', 'Bog\'lanish'].map(link => (
              <a
                key={link}
                href="#"
                className="text-gray-300 hover:text-orange-400 font-semibold transition-colors"
              >
                {link}
              </a>
            ))}
            {/* ↑ .map() bilan har bir link uchun <a> yaratamiz */}
          </div>

          {/* --- SAVAT TUGMASI --- */}
          <button className="relative bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-bold transition flex items-center gap-2">
            🛒 Savat
            {/* Savat soni badge'i */}
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-black">
                {/*
                  absolute  → mutlaq joylashuv (tugmaga nisbatan)
                  -top-2    → tepadan -8px (tugmadan tashqariga chiqadi)
                  -right-2  → o'ngdan -8px
                  w-5 h-5   → 20x20px doira
                  rounded-full → to'liq doira
                */}
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;