function HeroSection({ title, subtitle, buttonText, onButtonClick }) {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 min-h-screen flex items-center">
      {/*
        bg-gradient-to-br           → gradient pastga-o'ngga ketadi
        from-slate-900 via-... to-  → gradient ranglari
        min-h-screen                → kamida ekran balandligi
        flex items-center           → tarkib vertikal markaz
      */}

      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        {/* py-20 → yuqori-past 80px bo'shliq */}

        {/* Yuqori badge */}
        <div className="inline-block bg-orange-500/20 border border-orange-500/30 text-orange-400 px-4 py-2 rounded-full text-sm font-bold mb-6">
          {/*
            bg-orange-500/20  → orange fon, 20% shaffoflik
            border-orange.../30 → border, 30% shaffoflik
            rounded-full      → to'liq oval
            mb-6              → margin-bottom: 24px
          */}
          🔥 2024 Yilning Eng Yaxshi Taklifi
        </div>

        {/* Asosiy sarlavha */}
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
          {/*
            text-5xl      → telefon: 3rem
            md:text-7xl   → tablet+: 4.5rem
            font-black    → eng qalin (900)
            leading-tight → qatorlar orasida kamroq bo'shliq
          */}
          {title}
        </h1>

        {/* Tavsif */}
        <p className="text-gray-400 text-xl md:text-2xl mb-10 max-w-2xl mx-auto">
          {subtitle}
        </p>

        {/* Tugmalar */}
        <div className="flex gap-4 justify-center flex-wrap">

          {/* Asosiy tugma — onClick Props dan keladi */}
          <button
            onClick={onButtonClick}
            className="bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-black text-lg px-8 py-4 rounded-xl shadow-lg shadow-orange-500/25 transition-all duration-200"
          >
            {/*
              active:scale-95  → bosganda kichrayadi (95%)
              shadow-orange-500/25 → orange rangdagi soya
              transition-all   → barcha o'zgarishlar animatsiyali
            */}
            {buttonText} →
          </button>

          {/* Ikkinchi tugma */}
          <button className="border-2 border-white/20 hover:border-white/40 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all">
            Ko'proq bilish
          </button>
        </div>

        {/* Statistika */}
        <div className="mt-16 flex justify-center gap-12 flex-wrap">
          {[
            { num: '5,000+', label: 'Mahsulot' },
            { num: '50,000+', label: 'Xaridor' },
            { num: '99%', label: 'Mamnunlik' },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-black text-orange-400">{num}</div>
              <div className="text-gray-400 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;