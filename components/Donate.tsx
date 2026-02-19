import React, { useState, useRef } from 'react';
import { Upload, X, Camera, CheckCircle2, AlertCircle } from 'lucide-react';
import { ClothingItem, User } from '../types';

interface Props {
  user: User;
  onDonate: (item: ClothingItem) => void;
  onCancel: () => void;
}

const Donate: React.FC<Props> = ({ user, onDonate, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [size, setSize] = useState<ClothingItem['size']>('M');
  const [condition, setCondition] = useState<ClothingItem['condition']>('Good');
  const [category, setCategory] = useState('Tops');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !image) return;

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const newItem: ClothingItem = {
        id: Date.now().toString(),
        title,
        description,
        size,
        condition,
        category,
        location: user.location,
        donorName: user.name,
        donorId: user.id,
        imageUrl: image,
        availableTimes: ['Weekends'], // Default for demo
      };

      onDonate(newItem);
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-in pb-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
           <h1 className="text-3xl font-bold text-gray-900">Donate an Item</h1>
           <p className="text-gray-500">Give your clothes a second life.</p>
        </div>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-900">
           <X className="w-6 h-6" />
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          
          {/* Image Upload Section */}
          <div className="space-y-4">
             <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">Product Photo</label>
             <div 
                onClick={() => fileInputRef.current?.click()}
                className={`relative h-64 w-full rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden group ${
                  image ? 'border-eco-500 bg-gray-50' : 'border-gray-300 hover:border-eco-400 hover:bg-gray-50'
                }`}
             >
                {image ? (
                   <>
                     <img src={image} alt="Preview" className="w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold">
                        Click to Change Photo
                     </div>
                   </>
                ) : (
                   <div className="text-center p-6">
                      <div className="w-16 h-16 bg-eco-50 text-eco-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                         <Camera className="w-8 h-8" />
                      </div>
                      <p className="text-gray-900 font-bold text-lg">Upload a photo</p>
                      <p className="text-gray-500 text-sm mt-1">PNG, JPG up to 5MB</p>
                   </div>
                )}
                <input 
                   ref={fileInputRef}
                   type="file" 
                   accept="image/*" 
                   onChange={handleImageUpload} 
                   className="hidden" 
                />
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {/* Title */}
             <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">Item Title</label>
                <input
                   required
                   type="text"
                   value={title}
                   onChange={(e) => setTitle(e.target.value)}
                   placeholder="e.g. Vintage Denim Jacket"
                   className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-eco-500 outline-none transition-all"
                />
             </div>

             {/* Category */}
             <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">Category</label>
                <select
                   value={category}
                   onChange={(e) => setCategory(e.target.value)}
                   className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-eco-500 outline-none transition-all"
                >
                   {['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Shoes', 'Kids', 'Accessories'].map(c => (
                      <option key={c} value={c}>{c}</option>
                   ))}
                </select>
             </div>

             {/* Size */}
             <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">Size</label>
                <select
                   value={size}
                   onChange={(e) => setSize(e.target.value as any)}
                   className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-eco-500 outline-none transition-all"
                >
                   {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(s => (
                      <option key={s} value={s}>{s}</option>
                   ))}
                </select>
             </div>

             {/* Condition */}
             <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">Condition</label>
                <select
                   value={condition}
                   onChange={(e) => setCondition(e.target.value as any)}
                   className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-eco-500 outline-none transition-all"
                >
                   {['New', 'Like New', 'Good', 'Fair'].map(c => (
                      <option key={c} value={c}>{c}</option>
                   ))}
                </select>
             </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
             <label className="block text-sm font-bold text-gray-700">Description</label>
             <textarea
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell us about the item..."
                rows={4}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-eco-500 outline-none transition-all resize-none"
             />
          </div>

          <div className="pt-4 border-t border-gray-100 flex gap-4">
             <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-6 py-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors"
             >
                Cancel
             </button>
             <button
                type="submit"
                disabled={loading}
                className="flex-[2] px-6 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-eco-600 transition-colors shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
             >
                {loading ? 'Listing Item...' : 'List Item for Donation'} 
                {!loading && <Upload className="w-5 h-5" />}
             </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Donate;