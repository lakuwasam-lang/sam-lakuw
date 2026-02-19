import React, { useState } from 'react';
import { User } from '../types';
import { MapPin, Users, Ruler, Shirt, Check } from 'lucide-react';

interface Props {
  initialName: string;
  onComplete: (user: User) => void;
}

const ProfileSetup: React.FC<Props> = ({ initialName, onComplete }) => {
  const [location, setLocation] = useState('');
  const [familyMembers, setFamilyMembers] = useState(1);
  const [size, setSize] = useState<User['clothingSize']>('M');
  const [height, setHeight] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const newUser: User = {
        id: 'u_' + Date.now(),
        name: initialName,
        email: 'user@example.com',
        location,
        familyMembers,
        height,
        clothingSize: size,
        rating: 0,
        badges: [],
        donationsCount: 0
      };
      onComplete(newUser);
      setLoading(false);
    }, 1000);
  };

  const handleGeo = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(() => {
        setLocation("Current Location (GPS)");
      }, () => {
        alert("Permission denied or error.");
      });
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="max-w-xl w-full">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">Hi, {initialName}! 👋</h2>
          <p className="text-gray-500 text-lg">Let's tailor ReFit to your exact needs.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 bg-white">
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-eco-500" /> Your Location
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City or Neighborhood"
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:ring-2 focus:ring-eco-500 focus:bg-white outline-none transition-all"
                />
                <button type="button" onClick={handleGeo} className="bg-gray-100 hover:bg-gray-200 px-4 rounded-xl text-xs font-bold text-gray-600 transition-colors">
                  GPS
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <Users className="w-4 h-4 text-eco-500" /> Family Size
                </label>
                <input
                  type="number"
                  min="1"
                  value={familyMembers}
                  onChange={(e) => setFamilyMembers(parseInt(e.target.value))}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:ring-2 focus:ring-eco-500 focus:bg-white outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-eco-500" /> Height
                </label>
                <input
                  type="text"
                  placeholder="e.g., 5'9"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:ring-2 focus:ring-eco-500 focus:bg-white outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                <Shirt className="w-4 h-4 text-eco-500" /> Preferred Size
              </label>
              <div className="grid grid-cols-6 gap-2">
                {(['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`py-3 rounded-xl text-sm font-bold transition-all relative ${
                      size === s 
                        ? 'bg-gray-900 text-white shadow-lg scale-105' 
                        : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-eco-500 to-accent-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
          >
            {loading ? 'Creating Profile...' : 'Complete Setup'} <Check className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetup;