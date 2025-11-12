import React from 'react';
import { Product } from '../types';
import { WHATSAPP_LINK } from '../constants';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const handleOrderClick = (title: string) => {
    const message = encodeURIComponent(`Halo Dapur Allu, saya tertarik untuk memesan produk *${title}*. Mohon informasinya, terima kasih!`);
    window.open(`${WHATSAPP_LINK}?text=${message}`, '_blank');
  };

  return (
    <div className="bg-slate-900 rounded-xl shadow-lg hover:shadow-red-500/20 overflow-hidden transform hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
      <div className="p-6 flex flex-col flex-grow">
        <div className="text-5xl mb-4 text-center">{product.icon}</div>
        <h3 className="text-xl font-bold text-white text-center mb-2">{product.title}</h3>
        <p className="text-gray-400 text-center flex-grow mb-4">{product.description}</p>
        <div className="text-2xl font-bold text-red-500 text-center mb-6">{product.price}</div>
      </div>
      <button
        onClick={() => handleOrderClick(product.title)}
        className="w-full bg-red-600 text-white font-bold py-3 px-6 hover:bg-red-700 transition-colors duration-300 mt-auto"
      >
        Pesan Sekarang
      </button>
    </div>
  );
};

export default ProductCard;
