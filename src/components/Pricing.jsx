import React from 'react';
import { FiCheck, FiZap } from 'react-icons/fi';

const Pricing = () => {
  const plans = [
    { name: "Starter", price: "0", features: ["2 Projects", "Community Support", "1GB Space"], hot: false },
    { name: "Pro Plan", price: "49", features: ["Unlimited Projects", "24/7 Support", "50GB Space", "Analytics"], hot: true },
    { name: "Business", price: "99", features: ["Team Access", "API Access", "Custom Domain", "White Label"], hot: false }
  ];

  return (
    <section id="pricing" className="text-gray-600 body-font py-24 bg-slate-50">
      <div className="container px-5 mx-auto">
        <div className="text-center mb-16">
          <h1 className="sm:text-4xl text-3xl font-black text-gray-900">Simple Pricing</h1>
          <div className="h-1.5 w-20 bg-indigo-600 rounded mx-auto mt-4"></div>
        </div>
        <div className="flex flex-wrap -m-4 justify-center">
          {plans.map((plan, i) => (
            <div key={i} className="p-4 xl:w-1/3 md:w-1/2 w-full">
              <div className={`h-full p-8 rounded-3xl border-2 flex flex-col relative overflow-hidden bg-white transition-all ${plan.hot ? 'border-indigo-500 shadow-2xl scale-105 z-10' : 'border-gray-200'}`}>
                {plan.hot && <span className="bg-indigo-500 text-white px-4 py-1 tracking-widest text-xs absolute right-0 top-0 rounded-bl-xl font-bold">MOST POPULAR</span>}
                <h2 className="text-sm tracking-widest title-font mb-1 font-black text-indigo-500 uppercase">{plan.name}</h2>
                <h1 className="text-6xl text-gray-900 leading-none flex items-center pb-4 mb-4 border-b border-gray-100 font-black">
                  <span>${plan.price}</span>
                  <span className="text-lg ml-1 font-normal text-gray-400">/mo</span>
                </h1>
                <div className="flex-grow space-y-4 mb-8">
                  {plan.features.map(f => (
                    <p key={f} className="flex items-center text-gray-600 font-medium">
                      <FiCheck className="mr-3 text-indigo-500" strokeWidth={3} /> {f}
                    </p>
                  ))}
                </div>
                <button className={`w-full py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2 ${plan.hot ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-200' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                  Choose {plan.name} <FiZap />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;