
import React from 'react';
import { Shirt, Search, Handshake, ArrowRight, Upload, MessageCircle } from 'lucide-react';

interface Props {
  onBack: () => void;
}

const HowItWorks: React.FC<Props> = ({ onBack }) => {
  const steps = [
    {
      icon: Upload,
      title: "1. List or Donate",
      desc: "Snap a photo of clothes you no longer wear. Add simple details like size and condition. It only takes a minute to declutter responsibly."
    },
    {
      icon: Search,
      title: "2. Discover & Request",
      desc: "Browse our AI-curated catalogue tailored to your size and location. Found a gem? Send a request to the donor instantly."
    },
    {
      icon: Handshake,
      title: "3. Connect & ReFit",
      desc: "Once accepted, coordinate a pickup time via our inbox. Give the item a new home and earn sustainability points!"
    }
  ];

  return (
    <div className="min-h-screen bg-white animate-fade-in">
      <div className="max-w-5xl mx-auto px-6 py-12 md:py-20">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-eco-50 text-eco-600 text-sm font-bold tracking-wide uppercase mb-2">
            Simple & Circular
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tight">
            How <span className="text-transparent bg-clip-text bg-gradient-to-r from-eco-500 to-accent-600">ReFit</span> Works
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            ReFit makes it effortless to circulate fashion within your community. Join the movement in three easy steps.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative mb-20">
           {/* Connecting Line (Desktop Only) */}
           <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-1 bg-gradient-to-r from-gray-100 via-eco-100 to-gray-100 z-0"></div>

           {steps.map((step, idx) => (
             <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
               <div className="w-32 h-32 bg-white rounded-[2rem] border-4 border-gray-50 shadow-xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:border-eco-100 transition-all duration-300">
                 <div className="w-20 h-20 bg-gradient-to-br from-eco-500 to-accent-500 rounded-2xl flex items-center justify-center text-white shadow-lg transform rotate-3 group-hover:rotate-12 transition-transform">
                    <step.icon className="w-10 h-10" />
                 </div>
               </div>
               <div className="bg-gray-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mb-4 border-4 border-white shadow-md z-20 -mt-14">
                 {idx + 1}
               </div>
               <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
               <p className="text-gray-500 leading-relaxed px-4">{step.desc}</p>
             </div>
           ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gray-900 rounded-[2.5rem] p-8 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-eco-500/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to refresh your wardrobe?</h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto text-lg">
              Start exploring thousands of unique items or list your own in seconds. Completely free, forever.
            </p>
            <button 
                onClick={onBack}
                className="bg-white text-gray-900 hover:bg-eco-50 text-lg font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2 mx-auto"
            >
                Get Started <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default HowItWorks;
