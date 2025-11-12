import React from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import ScrollAnimator from './ScrollAnimator';

const Products: React.FC = () => {
  return (
    <ScrollAnimator>
      <section id="products" className="py-20 bg-slate-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Produk Pilihan Kami</h2>
            <p className="text-lg text-gray-400 mt-2">
              Berbagai varian sambal cumi dengan tingkat kepedasan yang berbeda
            </p>
            <div className="w-24 h-1 bg-red-500 mx-auto mt-4 rounded"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
        </div>
      </section>
    </ScrollAnimator>
  );
};

export default Products;