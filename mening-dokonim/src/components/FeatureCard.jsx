function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-slate-100">

      {/* Ikonka */}
      <div className="text-4xl mb-4">{icon}</div>

      {/* Sarlavha */}
      <h3 className="font-bold text-slate-800 text-sm mb-2">{title}</h3>

      {/* Tavsif */}
      <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
      {/*
        text-xs       → juda kichik matn (0.75rem)
        leading-relaxed → qatorlar orasida keng bo'shliq
      */}
    </div>
  );
}

export default FeatureCard;