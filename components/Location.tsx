import React from 'react';
import { LOCATION_INFO } from '../constants';
import ScrollAnimator from './ScrollAnimator';

const Location: React.FC = () => {
  return (
    <ScrollAnimator>
      <section id="location" className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Lokasi Kami</h2>
            <p className="text-lg text-gray-400 mt-2">
              Kunjungi kami atau pesan online dari lokasi kami di Bekasi.
            </p>
            <div className="w-24 h-1 bg-red-500 mx-auto mt-4 rounded"></div>
          </div>
          <div className="max-w-4xl mx-auto bg-slate-800 rounded-xl shadow-lg overflow-hidden">
            <div className="w-full h-96">
              <iframe
                src={LOCATION_INFO.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Dapur Allu di Google Maps"
              ></iframe>
            </div>
            <div className="p-6 text-center">
              <p className="text-gray-300 text-lg">
                {LOCATION_INFO.address}
              </p>
            </div>
          </div>
        </div>
      </section>
    </ScrollAnimator>
  );
};

export default Location;
