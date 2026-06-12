import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductCard from './components/ProductCard';
import FeatureCard from './components/FeatureCard';

// ===== Ma'lumotlar (odatda API dan keladi) =====
const products = [
  { id: 1, emoji: '📱', name: 'iPhone 15 Pro',  price: '$999',  badge: '🆕 Yangi' },
  { id: 2, emoji: '💻', name: 'MacBook Air M3', price: '$1,199', badge: '🔥 Hit' },
  { id: 3, emoji: '⌚', name: 'Apple Watch 9', price: '$399',  badge: null },
  { id: 4, emoji: '🎧', name: 'AirPods Pro',   price: '$249',  badge: '💎 Sale' },
  { id: 5, emoji: '📷', name: 'Sony Camera A7', price: '$2,999', badge: null },
  { id: 6, emoji: '🖥️', name: 'Dell Monitor 4K', price: '$699', badge: '🆕 Yangi' },
];

const features = [
  { icon: '🚚', title: 'Tez Yetkazish',  desc: 'Buyurtma kuni yetkazib beramiz' },
  { icon: '🔒', title: 'Xavfsiz To\'lov', desc: '100% xavfsiz to\'lov tizimi'  },
  { icon: '↩️', title: '30 Kun Qaytarish', desc: 'Muammosiz qaytarish garantiyasi' },
  { icon: '🎁', title: 'Sovg\'a Qadoqlash', desc: 'Bepul sovg\'a qadoqlash'   },
];

// ===== ASOSIY KOMPONENT =====
function App() {

  // 🌟 ASOSIY STATE: Savat soni
  const [cartCount, setCartCount] = useState(0);

  // Savatga qo'shish funksiyasi — ProductCard ga prop sifatida beramiz
  const addToCart = () => {
    setCartCount(prev => prev + 1);
    // prev — oldingi qiymat, +1 qilib yangilaymiz
  };

  return (
    <div className="min-h-screen bg-white">

      <Navbar
        siteName="ShopUz"
        cartCount={cartCount}
      />

      {/* HERO — katta reklama qismi */}
      <HeroSection
        title="Eng Yaxshi Texnologiyalar"
        subtitle="O'zbekistonning №1 online texnika do'koni. Sifat va arzonlik kafolati."
        buttonText="Hozir Xarid Qilish"
        onButtonClick={() => alert('Xush kelibsiz!')}
      />

      {/* IMTIYOZLAR — Features Bo'limi */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-black text-slate-800 text-center mb-10">
            Nima uchun bizdan xarid qilish? 🤔
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/*
              grid-cols-2    → telefon: 2 ustun
              md:grid-cols-4 → tablet+: 4 ustun
            */}
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                desc={feature.desc}
              />
              // ↑ har bir feature uchun FeatureCard yaratilyapti
            ))}
          </div>
        </div>
      </section>

      {/* MAHSULOTLAR BO'LIMI */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">

          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-black text-slate-800">
              🔥 Mashhur Mahsulotlar
            </h2>
            <span className="text-sm text-slate-500">
              Savat: {cartCount} ta mahsulot
            </span>
          </div>

          {/* Mahsulotlar tori */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/*
              grid-cols-1        → telefon: 1 ustun
              sm:grid-cols-2     → kichik tablet: 2 ustun
              lg:grid-cols-3     → laptop: 3 ustun
            */}
            {products.map((product) => (
              <ProductCard
                key={product.id}
                emoji={product.emoji}
                name={product.name}
                price={product.price}
                badge={product.badge}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-gray-400 text-center py-8">
        <p>© 2026 ShopUz. Barcha huquqlar himoyalangan.</p>
        <p className="text-sm mt-2">React.js + Tailwind CSS bilan qurilgan ⚡</p>
      </footer>
    </div>
  );
}

export default App;