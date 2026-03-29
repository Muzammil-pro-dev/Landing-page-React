import React from 'react';

const FeatureCard = ({ icon: Icon, title, desc }) => {
  return (
    <div className="p-4 md:w-1/3 flex flex-col text-center items-center group">
      <div className="w-20 h-20 inline-flex items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500 mb-5 flex-shrink-0 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white group-hover:rotate-6 shadow-sm">
        {Icon && <Icon size={35} />}
      </div>
      <div className="flex-grow">
        <h2 className="text-gray-900 text-xl title-font font-black mb-3">{title}</h2>
        <p className="leading-relaxed text-base text-gray-500 px-4">{desc}</p>
        <div className="mt-3 text-indigo-500 inline-flex items-center font-bold cursor-pointer hover:underline">
          Learn More
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;