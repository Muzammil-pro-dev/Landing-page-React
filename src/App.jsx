import React from 'react';
import Navbar from './components/Navbar';
import FeatureCard from './components/FeatureCard';
import Pricing from './components/Pricing';
import { FiZap, FiShield, FiSmartphone, FiTwitter, FiGithub, FiInstagram, FiMail, FiSend, FiUser, FiLayers } from 'react-icons/fi';

const featuresData = [
  { id: 1, icon: FiZap, title: "Blazing Fast", desc: "Powered by Vite 6 and React 19 for instant load times and optimal SEO performance." },
  { id: 2, icon: FiShield, title: "Bank Security", desc: "Enterprise-grade protection ensures your data and your users' privacy stay safe." },
  { id: 3, icon: FiSmartphone, title: "Mobile First", desc: "Designed to look perfect on every device, from the smallest phone to the largest 4K monitor." }
];

function App() {
  const handleContact = (e) => {
    e.preventDefault();
    alert("Message sent! We will contact you soon.");
  };

  return (
    <div className="min-h-screen bg-white selection:bg-indigo-600 selection:text-white">
      <Navbar />

      <main>
        {/* HERO */}
        <section id="home" className="text-gray-600 body-font py-16 md:py-24">
          <div className="container mx-auto flex px-5 md:flex-row flex-col items-center">
            <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
              <h1 className="title-font sm:text-7xl text-5xl mb-6 font-black text-gray-900 leading-[1.05]">
                Design Your <br />
                <span className="text-indigo-600 italic">Dream Project</span>
              </h1>
              <p className="mb-8 leading-relaxed text-xl text-gray-500 max-w-lg">
                The most advanced React landing page template. Clean code, reusable components, and fully responsive architecture.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
                <button className="text-white bg-indigo-600 py-4 px-12 hover:bg-indigo-700 rounded-full text-lg font-black shadow-2xl shadow-indigo-200 transition-all active:scale-95">Get Started</button>
                <button className="text-gray-700 bg-white border border-gray-200 py-4 px-12 hover:bg-gray-50 rounded-full text-lg font-black shadow-sm transition-all">Live Demo</button>
              </div>
            </div>
            <div className="lg:max-w-lg lg:w-full md:w-1/2 w-full mt-12 md:mt-0">
              <img className="object-cover object-center rounded-[2rem] shadow-2xl animate-pulse-slow w-full h-auto" alt="hero" src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072" />
            </div>
          </div>
        </section>

        {/* FEATURES - Functional Props Usage */}
        <section id="features" className="bg-indigo-50/50 py-24 border-y border-gray-100">
          <div className="container px-5 mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-xs text-indigo-600 tracking-[0.3em] font-black uppercase mb-2">Capabilities</h2>
              <h1 className="sm:text-4xl text-3xl font-black text-gray-900">Why Choose Vite_Labs?</h1>
              <div className="h-1.5 w-20 bg-indigo-600 rounded mx-auto mt-4"></div>
            </div>
            <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4 md:space-y-0 space-y-6">
              {featuresData.map(item => (
                <FeatureCard key={item.id} {...item} />
              ))}
            </div>
          </div>
        </section>

        <Pricing />

        {/* CONTACT */}
        <section id="contact" className="py-24">
          <div className="container px-5 mx-auto flex flex-col items-center">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-black text-gray-900">Get In Touch</h1>
              <p className="text-gray-500 mt-2">Let's build something amazing together.</p>
            </div>
            <form onSubmit={handleContact} className="lg:w-1/2 md:w-2/3 mx-auto bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100">
              <div className="flex flex-wrap -m-2">
                <div className="p-2 w-full md:w-1/2">
                  <label className="text-sm font-bold ml-1 flex items-center gap-1 mb-1"><FiUser className="text-indigo-600"/> Name</label>
                  <input required className="w-full bg-gray-50 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 py-3 px-4 outline-none transition-all" type="text" />
                </div>
                <div className="p-2 w-full md:w-1/2">
                  <label className="text-sm font-bold ml-1 flex items-center gap-1 mb-1"><FiMail className="text-indigo-600"/> Email</label>
                  <input required className="w-full bg-gray-50 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 py-3 px-4 outline-none transition-all" type="email" />
                </div>
                <div className="p-2 w-full">
                  <label className="text-sm font-bold ml-1 mb-1 block">Message</label>
                  <textarea required className="w-full bg-gray-50 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 h-32 py-3 px-4 outline-none transition-all resize-none"></textarea>
                </div>
                <button className="flex mx-auto mt-4 text-white bg-indigo-600 py-3 px-12 hover:bg-indigo-700 rounded-full font-black shadow-lg items-center gap-2 active:scale-95 transition-all">
                  <FiSend /> Send Message
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-5 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <FiLayers className="text-indigo-500" size={24} />
            <span className="text-xl font-black tracking-tighter uppercase">Landing Page</span>
          </div>
          <p className="text-gray-500 text-sm">© 2026 - Modern React Landing Page</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <FiTwitter className="hover:text-indigo-400 cursor-pointer transition-colors" size={22} />
            <FiGithub className="hover:text-indigo-400 cursor-pointer transition-colors" size={22} />
            <FiInstagram className="hover:text-indigo-400 cursor-pointer transition-colors" size={22} />
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;