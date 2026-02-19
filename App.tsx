
import React, { useState } from 'react';
import { User, ClothingItem, InboxItem } from './types';
import { MOCK_ITEMS, MOCK_INBOX } from './constants';
import ProfileSetup from './components/ProfileSetup';
import Explore from './components/Explore';
import Home from './components/Home';
import Donate from './components/Donate';
import Inbox from './components/Inbox';
import Chatbot from './components/Chatbot';
import Logo from './components/Logo';
import HowItWorks from './components/HowItWorks';
import { Menu, User as UserIcon, LogOut, Settings, Lock, KeyRound, X, Sparkles, PlusCircle, Inbox as InboxIcon, Mail } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'home' | 'explore' | 'donate' | 'profile' | 'settings' | 'inbox' | 'howItWorks'>('home');
  const [items, setItems] = useState<ClothingItem[]>(MOCK_ITEMS);
  const [inboxItems, setInboxItems] = useState<InboxItem[]>(MOCK_INBOX);
  
  const [loginName, setLoginName] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Login/Signup Form States
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const email = usernameInput.trim().toLowerCase();
    const password = passwordInput.trim();

    if (!email.endsWith('@gmail.com')) {
      setLoginError('Please enter a valid @gmail.com address.');
      return;
    }

    if (password.length === 0) {
      setLoginError('Please enter a password.');
      return;
    }

    // Determine initial name from email (e.g., "john" from "john@gmail.com")
    const derivedName = email.split('@')[0];
    const formattedName = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
    
    setLoginName(formattedName);
  };

  const handleLogout = () => {
    setUser(null);
    setLoginName('');
    setUsernameInput('');
    setPasswordInput('');
    setView('home');
    setIsMenuOpen(false);
    setIsLoginMode(true);
  };

  const handleDonate = (newItem: ClothingItem) => {
    setItems((prev) => [newItem, ...prev]);
    // Optionally update user stats here
    if (user) {
        setUser({ ...user, donationsCount: user.donationsCount + 1 });
    }
    setView('explore');
  };

  const handleRequestItem = (item: ClothingItem) => {
    // Logic: Create an "Outgoing" request for the current user
    const newRequest: InboxItem = {
        id: Date.now().toString(),
        type: 'outgoing',
        itemId: item.id,
        itemTitle: item.title,
        itemImageUrl: item.imageUrl,
        otherPartyName: item.donorName,
        status: 'pending',
        timestamp: new Date()
    };
    setInboxItems(prev => [newRequest, ...prev]);
  };

  const handleInboxAction = (id: string, action: 'accept' | 'decline') => {
      setInboxItems(prev => prev.map(item => {
          if (item.id === id) {
              return { ...item, status: action === 'accept' ? 'accepted' : 'declined' };
          }
          return item;
      }));
  };

  const pendingIncomingCount = inboxItems.filter(i => i.type === 'incoming' && i.status === 'pending').length;

  // Login/Signup Screen Component
  if (!user) {
    if (loginName) {
      return <ProfileSetup initialName={loginName} onComplete={(u) => { setUser(u); setView('home'); }} />;
    }
    return (
      <div className="min-h-screen bg-gradient-to-br from-eco-600 via-eco-400 to-accent-600 flex items-center justify-center p-4">
        <div className="bg-white/95 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/50 animate-fade-in-up">
          <div className="text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-6 hover:scale-105 transition-transform">
               <Logo className="w-full h-full drop-shadow-xl" />
            </div>
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-eco-600 to-accent-600 mb-2 tracking-tight">ReFit</h1>
            <p className="text-gray-500 font-medium">Wear. Share. Repeat.</p>
          </div>

          <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
            <button 
              onClick={() => { setIsLoginMode(true); setLoginError(''); }}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${isLoginMode ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Log In
            </button>
            <button 
              onClick={() => { setIsLoginMode(false); setLoginError(''); }}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${!isLoginMode ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-eco-500 transition-colors" />
                </div>
                <input 
                  type="email" 
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="name@gmail.com" 
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-11 pr-4 py-3.5 focus:ring-2 focus:ring-eco-500 focus:bg-white outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <KeyRound className="h-5 w-5 text-gray-400 group-focus-within:text-eco-500 transition-colors" />
                </div>
                <input 
                  type="password" 
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-11 pr-4 py-3.5 focus:ring-2 focus:ring-eco-500 focus:bg-white outline-none transition-all"
                />
              </div>
            </div>

            {loginError && (
              <div className="text-red-500 text-sm text-center bg-red-50 py-2.5 rounded-lg border border-red-100 flex items-center justify-center gap-2 animate-pulse">
                <Lock className="w-3 h-3" /> {loginError}
              </div>
            )}

            <button type="submit" className="w-full bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] hover:shadow-xl mt-4 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-300" /> {isLoginMode ? 'Start ReFitting' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-8">
            {isLoginMode ? 'New to ReFit?' : 'Already have an account?'} <span className="text-eco-600 font-bold cursor-pointer hover:underline" onClick={() => setIsLoginMode(!isLoginMode)}>{isLoginMode ? 'Sign Up' : 'Log In'}</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans relative selection:bg-eco-200">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setView('home')}>
               <div className="w-10 h-10 group-hover:rotate-12 transition-transform">
                  <Logo className="w-full h-full" />
               </div>
               <span className="font-bold text-2xl tracking-tighter text-gray-900">ReFit</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-1">
              {['home', 'explore', 'settings'].map((item) => (
                <button 
                  key={item}
                  onClick={() => setView(item as any)} 
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${view === item ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-eco-600 hover:bg-gray-50'}`}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}

              {/* Inbox Link */}
              <button 
                onClick={() => setView('inbox')}
                className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all ${view === 'inbox' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-eco-600 hover:bg-gray-50'}`}
              >
                 Inbox
                 {pendingIncomingCount > 0 && (
                     <span className="absolute top-1 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
                 )}
              </button>

              <button 
                onClick={() => setView('donate')}
                className="ml-2 bg-black hover:bg-eco-600 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg hover:scale-105 flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4" /> Donate
              </button>
              
              <div className="pl-6 ml-2 border-l border-gray-200 flex items-center gap-4">
                 <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 bg-eco-50 border border-eco-100 py-2 px-4 rounded-full">
                    <UserIcon className="w-4 h-4 text-eco-600" />
                    {user.name}
                 </div>
                 <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full">
                    <LogOut className="w-5 h-5" />
                 </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 p-2 hover:bg-gray-100 rounded-lg">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 absolute w-full z-50 shadow-lg animate-slide-down">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <button onClick={() => { setView('home'); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-lg">Home</button>
              <button onClick={() => { setView('explore'); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-lg">Explore</button>
              <button onClick={() => { setView('inbox'); setIsMenuOpen(false); }} className="flex items-center justify-between w-full text-left px-3 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-lg">
                  Inbox
                  {pendingIncomingCount > 0 && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{pendingIncomingCount}</span>}
              </button>
              <button onClick={() => { setView('donate'); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-lg">Donate</button>
              <button onClick={() => { setView('settings'); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-lg">Settings</button>
              <div className="border-t border-gray-100 my-2 pt-2">
                <button onClick={handleLogout} className="flex items-center gap-2 w-full text-left px-3 py-3 text-base font-medium text-red-500 hover:bg-red-50 rounded-lg">
                  <LogOut className="w-5 h-5" /> Sign Out
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {view === 'home' && <Home onExplore={() => setView('explore')} onHowItWorks={() => setView('howItWorks')} />}
        {view === 'howItWorks' && <HowItWorks onBack={() => setView('home')} />}
        {view === 'explore' && <Explore user={user} items={items} onRequestItem={handleRequestItem} />}
        {view === 'inbox' && <Inbox items={inboxItems} onAction={handleInboxAction} />}
        {view === 'donate' && <Donate user={user} onDonate={handleDonate} onCancel={() => setView('explore')} />}
        {view === 'settings' && (
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
             <div className="flex items-center gap-6 mb-8">
               <div className="w-20 h-20 bg-gradient-to-br from-eco-400 to-accent-400 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                 {user.name.charAt(0)}
               </div>
               <div>
                 <h2 className="text-3xl font-bold text-gray-900">{user.name}</h2>
                 <p className="text-gray-500">{user.email}</p>
                 <div className="flex gap-3 mt-3">
                    <span className="bg-yellow-50 text-yellow-700 border border-yellow-200 text-xs px-3 py-1 rounded-full font-bold">4.8 ★ Rating</span>
                    <span className="bg-eco-50 text-eco-700 border border-eco-200 text-xs px-3 py-1 rounded-full font-bold">{user.donationsCount} Impact Score</span>
                 </div>
               </div>
             </div>
             
             <div className="space-y-6">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                   <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-gray-800"><Settings className="w-5 h-5 text-gray-400" /> Style Profile</h3>
                   <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                      <div>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Location</span>
                        <span className="font-medium text-gray-900">{user.location}</span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Size</span>
                        <span className="inline-block bg-white border border-gray-200 px-2 py-0.5 rounded text-sm font-medium">{user.clothingSize}</span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Height</span>
                        <span className="font-medium text-gray-900">{user.height}</span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Family</span>
                        <span className="font-medium text-gray-900">{user.familyMembers} Members</span>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        )}
      </main>

      {/* Floating Chatbot */}
      <Chatbot />
    </div>
  );
};

export default App;
