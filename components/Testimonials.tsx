import React from 'react';
import { TESTIMONIALS } from '../constants';
import TestimonialCard from './TestimonialCard';
import ScrollAnimator from './ScrollAnimator';

const Testimonials: React.FC = () => {
  return (
    <ScrollAnimator>
      <section id="testimonials" className="py-20 bg-slate-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Apa Kata Mereka?</h2>
            <p className="text-lg text-gray-400 mt-2">
              Testimoni dari para pelanggan setia Dapur Allu.
            </p>
            <div className="w-24 h-1 bg-red-500 mx-auto mt-4 rounded"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
    </ScrollAnimator>
  );
};

export default Testimonials;