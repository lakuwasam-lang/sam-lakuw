
import React from 'react';
import { MOCK_LEADERBOARD } from '../constants';
import { Award, Heart, Recycle, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
  onExplore: () => void;
  onHowItWorks: () => void;
}

const Home: React.FC<Props> = ({ onExplore, onHowItWorks }) => {
  return (
    <div className="space-y-20 pb-20 animate-fade-in">
      {/* Hero */}
      <section className="relative bg-gray-900 text-white rounded-[2.5rem] overflow-hidden mx-0 md:mx-4 mt-4 shadow-2xl group">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-[2s]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-eco-900/90 via-accent-900/80 to-transparent"></div>
        
        <div className="relative z-10 px-8 py-24 md:py-40 max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1 py-1.5 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-eco-200 text-sm font-bold tracking-wide">
              <Sparkles className="w-3 h-3" /> The #1 Fashion Re-Commerce App
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter leading-[1.1]">
            ReFit Your <br/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-eco-300 to-accent-300">World.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-2xl font-light leading-relaxed">
            Join the movement. Trade, donate, and discover pre-loved fashion that fits your style and saves the planet.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <button onClick={onExplore} className="bg-white text-gray-900 hover:bg-eco-50 text-lg font-bold py-4 px-10 rounded-full transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-xl shadow-white/10">
              Start Exploring <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={onHowItWorks}
              className="bg-transparent hover:bg-white/10 text-white text-lg font-semibold py-4 px-10 rounded-full border-2 border-white/20 transition-all backdrop-blur-sm"
            >
              How It Works
            </button>
          </div>
        </div>
      </section>

      {/* Stats/Mission */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {[
          { icon: Recycle, title: "Zero Waste", desc: "Keep good textiles out of landfills.", color: "text-eco-500", bg: "bg-eco-50" },
          { icon: Heart, title: "Community First", desc: "Support families in your local neighborhood.", color: "text-red-500", bg: "bg-red-50" },
          { icon: TrendingUp, title: "Circular Economy", desc: "Promote sustainable consumption habits.", color: "text-accent-500", bg: "bg-accent-50" }
        ].map((f, i) => (
          <div key={i} className="group p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className={`w-20 h-20 ${f.bg} ${f.color} rounded-2xl rotate-3 group-hover:rotate-12 transition-transform flex items-center justify-center mx-auto mb-6`}>
              <f.icon className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">{f.title}</h3>
            <p className="text-gray-500 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Leaderboard */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-[2.5rem] p-8 md:p-16 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-eco-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-8">
              <div className="flex items-center gap-4 mb-2">
                <div className="bg-yellow-400/20 p-3 rounded-xl">
                  <Award className="w-10 h-10 text-yellow-400" />
                </div>
                <h2 className="text-4xl font-bold">Community Heroes</h2>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                Meet the trendsetters making the biggest impact this month. Top donors earn exclusive <span className="text-eco-400 font-bold">ReFit Badges</span> and premium visibility.
              </p>
              
              <div className="space-y-4 mt-8">
                {MOCK_LEADERBOARD.slice(0, 3).map((u, idx) => (
                  <div key={idx} className="flex items-center gap-5 bg-white/5 p-4 pr-8 rounded-2xl backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="font-bold text-xl text-gray-900 bg-yellow-400 w-10 h-10 flex items-center justify-center rounded-full shadow-lg shadow-yellow-400/20">#{idx + 1}</div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg">{u.name}</h4>
                      <span className="text-xs text-eco-300 font-bold uppercase tracking-widest">{u.badge}</span>
                    </div>
                    <div className="text-2xl font-bold tracking-tight">{u.donations} <span className="text-sm font-normal text-gray-400">Items</span></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full h-[400px] bg-white/5 rounded-3xl p-8 border border-white/10 shadow-inner">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Donation Volume</h3>
              <ResponsiveContainer width="100%" height="90%">
                <BarChart data={MOCK_LEADERBOARD}>
                  <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                    contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px', color: '#fff', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                  />
                  <Bar dataKey="donations" radius={[8, 8, 8, 8]} barSize={40}>
                    {MOCK_LEADERBOARD.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#fbbf24' : '#22d3ee'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
