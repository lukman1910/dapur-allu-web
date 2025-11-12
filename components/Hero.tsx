import React from "react";
import { TypeAnimation } from "react-type-animation";

// 1. TAMBAHKAN IMPORT GAMBAR INI
// Path ini mengasumsikan folder 'assets' ada di luar 'components'
// Ganti 'dapurallu.jpeg' jika nama filenya berbeda
import heroImage from "../assets/dapuralluqaf.jpg";

const Hero: React.FC = () => {
  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex justify-center overflow-hidden bg-cover bg-center bg-fixed pt-24 md:pt-0 md:items-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.8)), url(https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=2070&auto=format&fit=crop)",
      }}
    >
           {" "}
      <div className="container mx-auto px-6 text-center z-10 grid md:grid-cols-2 gap-8 items-center">
               {" "}
        <div className="text-center md:text-left animate-fade-in-up">
                   {" "}
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
                        Sambal Cumi Pedas{" "}
            {/* 2. INI YANG DIGANTI: SPAN MENJADI TYPEANIMATION */}
            <TypeAnimation
              sequence={[
                "Dapur Allu", // Teks pertama
                2000, // Tunggu 2 detik
                "", // Hapus teks
                500, // Tunggu 0.5 detik
              ]}
              wrapper="span"
              cursor={true}
              repeat={Infinity}
              className="text-red-500" // Tetap pakai class aslinya
            />
            {/* Kode Anda yang lama: <span className="text-red-500">Dapur Allu</span> */}
                     {" "}
          </h1>
                   {" "}
          <p className="text-xl md:text-2xl text-red-300 font-light mb-6">
            Kelezatan Pedas yang Menggugah Selera{" "}
          </p>
                   {" "}
          <p className="text-md md:text-lg text-gray-300 max-w-xl mb-8">
            Rasakan sensasi pedas yang autentik dengan sambal cumi khas Dapur
            Allu. Dibuat dari cumi segar dan rempah pilihan, setiap gigitan
            adalah perjalanan cita rasa yang tak terlupakan.{" "}
          </p>
                   {" "}
          <a
            href="#products"
            onClick={handleCTAClick}
            className="bg-red-600 text-white font-bold py-3 px-8 rounded-full hover:bg-red-700 transition-transform transform hover:scale-105 duration-300 shadow-lg shadow-red-500/30 text-lg inline-flex items-center gap-3"
          >
                        Lihat Produk Kami            {" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              _
              fill="currentColor"
            >
                           {" "}
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
                         {" "}
            </svg>
                     {" "}
          </a>
                 {" "}
        </div>
               {" "}
        <div
          className="relative flex justify-center items-center h-80 sm:h-96 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
                    {/* Decorative background glow */}         {" "}
          <div className="absolute w-72 h-72 sm:w-80 sm:h-80 bg-red-500/20 rounded-full blur-3xl"></div>
                    {/* Main product image */}         {" "}
          <div className="relative w-80 h-80 sm:w-96 sm:h-96 transform transition-transform duration-500 hover:scale-105 cursor-pointer">
                       {" "}
            <img
              src={heroImage} // 3. INI YANG DIGANTI: DARI STRING KE VARIABEL
              alt="Sambal Cumi Dapur Allu dalam toples"
              className="w-full h-full object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.7)] animate-slow-float"
            />
            {/* Kode Anda yang lama: src="../assets/dapurallu.jpeg" */}         {" "}
          </div>
                 {" "}
        </div>
             {" "}
      </div>
         {" "}
    </section>
  );
};

export default Hero;
