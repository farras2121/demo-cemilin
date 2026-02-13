"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-yellow-50 via-green-50 to-yellow-100 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl">
        
        

        {/* Title */}
        <h1 className="text-6xl md:text-7xl font-extrabold mb-4 leading-tight">
          <span className="bg-gradient-to-r from-green-600 via-yellow-600 to-green-600 bg-clip-text text-transparent animate-gradient">
            CemilinSite
          </span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-gray-700 text-xl md:text-2xl mb-4 font-medium">
          Website Pemesanan Makanan Sederhana
        </p>
        
        <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
          Pesan makanan favorit Anda dengan mudah, cepat, dan praktis. 
          Nikmati berbagai pilihan menu lezat!
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link href="/menu">
            <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-10 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 text-lg">
              Lihat Menu
              <span>→</span>
            </button>
          </Link>
          
          <Link href="/admin">
            <button className="bg-white hover:bg-yellow-50 text-gray-800 font-bold py-4 px-10 rounded-2xl shadow-lg hover:shadow-xl border-2 border-yellow-400 hover:border-yellow-500 transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 text-lg">
              Admin Panel
            </button>
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl border-2 border-yellow-200 hover:border-yellow-400 transition-all transform hover:-translate-y-2">
            {/* <div className="text-5xl mb-4">⚡</div> */}
            <h3 className="text-xl font-bold text-gray-800 mb-2">Cepat & Mudah</h3>
            <p className="text-gray-600">Pesan makanan dalam hitungan detik</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl border-2 border-green-200 hover:border-green-400 transition-all transform hover:-translate-y-2">
            {/* <div className="text-5xl mb-4">🎯</div> */}
            <h3 className="text-xl font-bold text-gray-800 mb-2">Menu Variatif</h3>
            <p className="text-gray-600">Berbagai pilihan makanan lezat</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl border-2 border-yellow-200 hover:border-yellow-400 transition-all transform hover:-translate-y-2">
            {/* <div className="text-5xl mb-4">💳</div> */}
            <h3 className="text-xl font-bold text-gray-800 mb-2">Pembayaran Fleksibel</h3>
            <p className="text-gray-600">Cash atau QRIS, pilih sesuai keinginan</p>
          </div>
        </div>
      </div>

      {/* Floating Food Icons */}
      <div className="absolute top-1/4 left-10 text-6xl opacity-20 animate-float">🍌</div>
      <div className="absolute top-1/3 right-20 text-5xl opacity-20 animate-float animation-delay-1000">🍌</div>
      <div className="absolute bottom-1/4 left-20 text-5xl opacity-20 animate-float animation-delay-2000">🍌</div>
      <div className="absolute bottom-1/3 right-10 text-6xl opacity-20 animate-float animation-delay-3000">🍌</div>
    </main>
  );
}