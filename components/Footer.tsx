import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 py-8 border-t border-slate-700">
      <div className="container mx-auto px-6 text-center text-gray-400">
        <p className="text-2xl font-bold text-red-500 mb-2">🌶️ Dapur Allu</p>
        <p className="mb-1">&copy; 2025 Dapur Allu. Semua Hak Dilindungi.</p>
        <p>
          Dibuat dengan ❤️ untuk pecinta sambal cumi by{" "}
          <span>Lukman Hakim</span>{" "}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
