import React from 'react';
import { ContactItem as ContactItemType } from '../types';

interface ContactItemProps {
  item: ContactItemType;
}

const ContactItem: React.FC<ContactItemProps> = ({ item }) => {
  return (
    <div className="flex flex-col items-center bg-slate-900 p-6 rounded-lg shadow-lg hover:shadow-red-500/20 transform hover:-translate-y-1 transition-all duration-300">
      <div className="text-4xl mb-3">{item.icon}</div>
      <strong className="text-lg text-white">{item.title}</strong>
      <span className="text-red-400">{item.value}</span>
    </div>
  );
};

export default ContactItem;