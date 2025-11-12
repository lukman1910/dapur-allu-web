import React from 'react';
import { ABOUT_ITEMS } from '../constants';
import AboutCard from './AboutCard';
import ScrollAnimator from './ScrollAnimator';

const About: React.FC = () => {
  return (
    <ScrollAnimator>
      <section id="about" className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Mengapa Memilih Dapur Allu?</h2>
            <div className="w-24 h-1 bg-red-500 mx-auto mt-4 rounded"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ABOUT_ITEMS.map((item, index) => (
              <AboutCard key={index} item={item} />
            ))}
          </div>
        </div>
      </section>
    </ScrollAnimator>
  );
};

export default About;