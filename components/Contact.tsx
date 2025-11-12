import React from 'react';
import { CONTACT_ITEMS } from '../constants';
import ContactItem from './ContactItem';
import ScrollAnimator from './ScrollAnimator';

const Contact: React.FC = () => {
  return (
    <ScrollAnimator>
      <section id="contact" className="py-20 bg-slate-800">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Hubungi Kami</h2>
          <p className="text-lg text-gray-400 mt-2 max-w-2xl mx-auto">
            Pesan sekarang dan rasakan kelezatan sambal cumi Dapur Allu! Kami siap melayani pesanan Anda.
          </p>
          <div className="w-24 h-1 bg-red-500 mx-auto mt-4 rounded mb-12"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {CONTACT_ITEMS.map((item, index) => (
              <ContactItem key={index} item={item} />
            ))}
          </div>
        </div>
      </section>
    </ScrollAnimator>
  );
};

export default Contact;