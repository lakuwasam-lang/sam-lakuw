
import React, { useState } from 'react';
import { InboxItem } from '../types';
import { Check, X, Clock, MessageCircle, ShoppingBag, ArrowRight } from 'lucide-react';

interface Props {
  items: InboxItem[];
  onAction: (id: string, action: 'accept' | 'decline') => void;
}

const Inbox: React.FC<Props> = ({ items, onAction }) => {
  const [activeTab, setActiveTab] = useState<'incoming' | 'outgoing'>('incoming');

  const filteredItems = items.filter(item => item.type === activeTab);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(date);
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in pb-20">
      <div className="flex items-center justify-between mb-8">
        <div>
            <h1 className="text-3xl font-bold text-gray-900">Inbox</h1>
            <p className="text-gray-500">Manage your requests and exchanges.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex p-1 bg-gray-100 rounded-xl mb-8 w-fit">
        <button
          onClick={() => setActiveTab('incoming')}
          className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
            activeTab === 'incoming' 
              ? 'bg-white text-gray-900 shadow-md' 
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          Received Requests
          {items.filter(i => i.type === 'incoming' && i.status === 'pending').length > 0 && (
            <span className="ml-2 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                {items.filter(i => i.type === 'incoming' && i.status === 'pending').length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('outgoing')}
          className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
            activeTab === 'outgoing' 
              ? 'bg-white text-gray-900 shadow-md' 
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          Sent Requests
        </button>
      </div>

      <div className="space-y-4">
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
               {activeTab === 'incoming' ? <MessageCircle className="w-8 h-8 text-gray-300" /> : <ShoppingBag className="w-8 h-8 text-gray-300" />}
            </div>
            <h3 className="text-lg font-bold text-gray-900">No {activeTab} requests yet</h3>
            <p className="text-gray-400 text-sm">When you interact with the community, updates will appear here.</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <div key={item.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-5 items-start sm:items-center">
              
              {/* Image */}
              <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                <img src={item.itemImageUrl} alt={item.itemTitle} className="w-full h-full object-cover" />
                <div className={`absolute bottom-0 left-0 right-0 h-1.5 ${
                  item.status === 'accepted' ? 'bg-green-500' : item.status === 'declined' ? 'bg-red-500' : 'bg-yellow-400'
                }`}></div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex justify-between items-start">
                   <h3 className="font-bold text-gray-900 text-lg">{item.itemTitle}</h3>
                   <span className="text-xs font-medium text-gray-400">{formatDate(item.timestamp)}</span>
                </div>
                
                <p className="text-sm text-gray-600 mt-1">
                   {activeTab === 'incoming' ? (
                       <>Requested by <span className="font-bold text-gray-800">{item.otherPartyName}</span></>
                   ) : (
                       <>Request sent to <span className="font-bold text-gray-800">{item.otherPartyName}</span></>
                   )}
                </p>

                {item.message && (
                  <div className="mt-2 bg-gray-50 p-2 rounded-lg text-xs text-gray-500 italic flex items-center gap-2">
                    <MessageCircle className="w-3 h-3" /> "{item.message}"
                  </div>
                )}
                
                {/* Status Indicator (Mobile/Desktop) */}
                <div className="mt-3 flex items-center gap-2">
                    {item.status === 'pending' && <span className="text-xs font-bold text-yellow-600 bg-yellow-50 px-2 py-1 rounded-md flex items-center gap-1"><Clock className="w-3 h-3" /> Pending</span>}
                    {item.status === 'accepted' && <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md flex items-center gap-1"><Check className="w-3 h-3" /> Accepted</span>}
                    {item.status === 'declined' && <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded-md flex items-center gap-1"><X className="w-3 h-3" /> Declined</span>}
                </div>
              </div>

              {/* Actions */}
              {activeTab === 'incoming' && item.status === 'pending' && (
                <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                  <button 
                    onClick={() => onAction(item.id, 'decline')}
                    className="flex-1 sm:flex-none py-2 px-4 rounded-xl border border-gray-200 text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-100 font-bold text-sm transition-colors"
                  >
                    Decline
                  </button>
                  <button 
                    onClick={() => onAction(item.id, 'accept')}
                    className="flex-1 sm:flex-none py-2 px-4 rounded-xl bg-gray-900 text-white hover:bg-eco-600 font-bold text-sm transition-colors shadow-lg"
                  >
                    Accept
                  </button>
                </div>
              )}

              {/* Outgoing view specific actions/info */}
              {activeTab === 'outgoing' && item.status === 'accepted' && (
                 <button className="flex items-center gap-2 text-eco-600 font-bold text-sm hover:underline">
                    Arrange Pickup <ArrowRight className="w-4 h-4" />
                 </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Inbox;
