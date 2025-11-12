import React from 'react';
import { AboutItem } from '../types';

interface AboutCardProps {
  item: AboutItem;
}

const AboutCard: React.FC<AboutCardProps> = ({ item }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-md text-center transform hover:scale-105 transition-transform duration-300">
      <div className="text-5xl mb-4">{item.icon}</div>
      <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
      <p className="text-gray-400">{item.description}</p>
    </div>
  );
};

export default AboutCard;