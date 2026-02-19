
import React, { useEffect, useState } from 'react';
import { User, ClothingItem } from '../types';
import { getAIRecommendations } from '../services/geminiService';
import { Star, MapPin, Clock, Sparkles, X, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface Props {
  user: User;
  items: ClothingItem[];
  onRequestItem: (item: ClothingItem) => void;
}

const Explore: React.FC<Props> = ({ user, items: allItems, onRequestItem }) => {
  const [items, setItems] = useState<ClothingItem[]>(allItems);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Recommended');
  
  // Modal State
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null);
  const [requestStatus, setRequestStatus] = useState<'idle' | 'success'>('idle');

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      if (filter === 'Recommended') {
        const recommendedIds = await getAIRecommendations(user, allItems);
        const sorted = [...allItems].sort((a, b) => {
           const aIn = recommendedIds.includes(a.id);
           const bIn = recommendedIds.includes(b.id);
           return (aIn === bIn) ? 0 : aIn ? -1 : 1;
        });
        setItems(sorted);
      } else {
        setItems(allItems);
      }
      setLoading(false);
    };

    fetchRecommendations();
  }, [user, filter, allItems]);

  const handleRequestClick = (item: ClothingItem) => {
    setSelectedItem(item);
    setRequestStatus('idle');
  };

  const handleConfirmRequest = () => {
    if (selectedItem) {
        onRequestItem(selectedItem);
    }
    setRequestStatus('success');
    setTimeout(() => {
      setSelectedItem(null);
      setRequestStatus('idle');
    }, 2500);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Discover & ReFit</h1>
          <p className="text-gray-500 mt-2 text-lg">Curated sustainable fashion just for you.</p>
        </div>
        
        <div className="flex bg-white rounded-xl p-1.5 shadow-sm border border-gray-100">
          {['Recommended', 'All Items', 'Nearby'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                filter === f ? 'bg-gray-900 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-pulse">
          {[1,2,3].map(i => (
            <div key={i} className="h-96 bg-gray-200 rounded-3xl"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div key={item.id} className="group bg-white rounded-3xl overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 border border-gray-100 flex flex-col hover:-translate-y-2">
              <div className="relative h-72 overflow-hidden">
                <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/10 transition-colors z-10"></div>
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                
                <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-gray-900 uppercase tracking-wide border border-white/50">
                  {item.condition}
                </div>
                
                {item.size === user.clothingSize && (
                  <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-eco-500 to-accent-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Best Match
                  </div>
                )}
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-eco-600 transition-colors">{item.title}</h3>
                  <span className="bg-gray-100 text-gray-800 text-sm font-bold px-2.5 py-1 rounded-lg">
                    {item.size}
                  </span>
                </div>
                
                <p className="text-gray-500 text-sm line-clamp-2 mb-6 leading-relaxed">{item.description}</p>
                
                <div className="mt-auto space-y-4">
                  <div className="flex items-center text-xs font-medium text-gray-400 gap-4 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> {item.location}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {item.availableTimes[0]}</span>
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-600 text-xs font-bold">
                        {item.donorName.charAt(0)}
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-gray-900">{item.donorName}</p>
                        <div className="flex text-yellow-400 mt-0.5">
                          {[1,2,3,4,5].map(s => <Star key={s} className="w-2.5 h-2.5 fill-current" />)}
                        </div>
                      </div>
                    </div>
                    
                    <button 
                        onClick={() => handleRequestClick(item)}
                        className="bg-gray-900 hover:bg-eco-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg hover:shadow-eco-200 hover:scale-105"
                    >
                      Request
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" onClick={() => setSelectedItem(null)}></div>
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden relative z-10 flex flex-col md:flex-row animate-scale-in">
                
                {requestStatus === 'success' ? (
                     <div className="w-full flex flex-col items-center justify-center p-20 text-center">
                        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                            <CheckCircle2 className="w-12 h-12 text-green-600" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Request Sent!</h2>
                        <p className="text-gray-500 text-lg">The donor has been notified. Check your inbox soon!</p>
                     </div>
                ) : (
                    <>
                        {/* Image Side */}
                        <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-gray-100">
                             <img src={selectedItem.imageUrl} alt={selectedItem.title} className="w-full h-full object-cover" />
                             <button onClick={() => setSelectedItem(null)} className="absolute top-4 left-4 bg-white/50 hover:bg-white p-2 rounded-full backdrop-blur-md md:hidden transition-all">
                                 <X className="w-5 h-5" />
                             </button>
                        </div>

                        {/* Content Side */}
                        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col h-full overflow-y-auto">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="bg-eco-50 text-eco-700 text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider">{selectedItem.category}</span>
                                        <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider">{selectedItem.condition}</span>
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-900 leading-tight">{selectedItem.title}</h2>
                                </div>
                                <button onClick={() => setSelectedItem(null)} className="hidden md:block text-gray-400 hover:text-gray-900 p-1">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                {selectedItem.description}
                                <br />
                                <span className="text-sm text-gray-400 mt-2 block">Perfect for the upcoming season. Kept in a smoke-free home.</span>
                            </p>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="bg-gray-50 p-4 rounded-2xl">
                                    <span className="text-xs font-bold text-gray-400 uppercase">Size</span>
                                    <p className="text-xl font-bold text-gray-900">{selectedItem.size}</p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-2xl">
                                    <span className="text-xs font-bold text-gray-400 uppercase">Location</span>
                                    <p className="text-lg font-bold text-gray-900 truncate">{selectedItem.location}</p>
                                </div>
                            </div>

                            {/* Donor Info */}
                            <div className="border-t border-gray-100 pt-6 mb-8">
                                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Donated By</h3>
                                <div className="flex items-center gap-4">
                                     <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-eco-400 to-accent-400 flex items-center justify-center text-white text-lg font-bold">
                                         {selectedItem.donorName.charAt(0)}
                                     </div>
                                     <div>
                                         <p className="font-bold text-gray-900">{selectedItem.donorName}</p>
                                         <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <span className="flex text-yellow-400">
                                                <Star className="w-4 h-4 fill-current" /> 4.9
                                            </span>
                                            <span>•</span>
                                            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-green-500" /> Verified Donor</span>
                                         </div>
                                     </div>
                                </div>
                            </div>

                            <div className="mt-auto">
                                <button onClick={handleConfirmRequest} className="w-full bg-gray-900 hover:bg-eco-600 text-white font-bold text-lg py-4 rounded-xl shadow-xl hover:shadow-eco-500/30 transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2">
                                    Confirm Request <Sparkles className="w-5 h-5 text-yellow-300" />
                                </button>
                                <p className="text-center text-xs text-gray-400 mt-3">
                                    By requesting, you agree to arrange pickup within 48 hours.
                                </p>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
      )}
    </div>
  );
};

export default Explore;
