// src/layouts/GlassLayout.jsx

export default function GlassLayout({ children, title, subtitle, image }) {
  const bg = image;

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 relative overflow-hidden">

      {/* خلفية عامة */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#000000aa,_transparent_60%),radial-gradient(circle_at_bottom,_#000000aa,_transparent_55%)] pointer-events-none" />

      {/* شريط جانبي مثل النموذج */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-20">
        <div className="flex flex-col items-center gap-4 bg-black/50 border border-white/10 backdrop-blur-xl rounded-full p-3 shadow-xl">
          <button className="w-9 h-9 rounded-full bg-white/10 text-xs hover:bg-white/20 transition">🏠</button>
          <button className="w-9 h-9 rounded-full bg-white/10 text-xs hover:bg-white/20 transition">👤</button>
          <button className="w-9 h-9 rounded-full bg-white/10 text-xs hover:bg-white/20 transition">✏️</button>
        </div>
      </div>

      {/* البطاقة الرئيسية */}
      <div className="relative z-10 max-w-5xl w-full">
        <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[32px] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.7)] flex flex-col md:flex-row">

          {/* يسار: صورة خلفية */}
          <div className="md:w-1/2 w-full h-64 md:h-auto relative">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${bg})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-black/30" />
          </div>

          {/* يمين: المحتوى */}
          <div className="md:w-1/2 w-full px-8 py-10 md:px-10 md:py-12 flex flex-col justify-center bg-gradient-to-br from-gray-900/80 via-gray-900/60 to-gray-800/80">
            {(title || subtitle) && (
              <div className="mb-6">
                {title && <h1 className="text-2xl md:text-3xl font-semibold">{title}</h1>}
                {subtitle && <p className="mt-2 text-sm text-gray-300">{subtitle}</p>}
              </div>
            )}

            {children}
          </div>
        </div>
      </div>

    </div>
  );
}
