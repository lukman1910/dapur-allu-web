import React from "react";
import { GALLERY_IMAGES } from "../constants";
import ScrollAnimator from "./ScrollAnimator";

const Gallery: React.FC = () => {
  return (
    <ScrollAnimator>
      <section id="gallery" className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Galeri Dapur Allu
            </h2>
            <p className="text-lg text-gray-400 mt-2">
              Mengintip proses di balik kelezatan sambal cumi kami.
            </p>
            <div className="w-24 h-1 bg-red-500 mx-auto mt-4 rounded"></div>
          </div>
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {GALLERY_IMAGES.map((image, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
              >
                <img
                  className="w-full h-auto object-cover"
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </ScrollAnimator>
  );
};

export default Gallery;
