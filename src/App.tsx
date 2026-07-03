/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Music, LayoutDashboard, ShoppingCart, Search } from 'lucide-react';
import { motion } from 'motion/react';
import AdminDashboard from './components/AdminDashboard';
import GuestPortal from './components/GuestPortal';
import RentFlow from './components/RentFlow';
// Placeholder components
const LandingPage = ({ setView }: { setView: (view: string) => void }) => (
  <div className="flex flex-col items-center justify-center h-[70vh] gap-6 text-center">
    <h1 className="text-5xl font-bold tracking-tight">Welcome to GGG Rental Services</h1>
    <p className="text-zinc-400 text-lg">Manage your club utility rentals with ease.</p>
    <div className="flex gap-4">
      <button onClick={() => setView('rent')} className="bg-brand-indigo text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-600 transition-colors">Rent</button>
      <button onClick={() => setView('track')} className="bg-brand-pink text-white px-8 py-3 rounded-full font-bold hover:bg-pink-600 transition-colors">Track Order</button>
    </div>
    <button onClick={() => setView('admin')} className="text-zinc-500 hover:text-zinc-300 underline mt-10">Admin Access</button>
  </div>
);

export default function App() {
  const [view, setView] = useState<'landing' | 'rent' | 'track' | 'admin'>('landing');

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 sm:p-8">
      <header className="max-w-7xl mx-auto flex items-center justify-between pb-8 border-b border-zinc-800 mb-8">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('landing')}>
          <div className="bg-brand-indigo p-3 rounded-2xl">
            <Music className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">GGG Rental</h1>
        </div>
      </header>

      <motion.main 
        key={view}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        {view === 'landing' && <LandingPage setView={setView} />}
        {view === 'rent' && <RentFlow />}
        {view === 'track' && <GuestPortal />}
        {view === 'admin' && <AdminDashboard />}
      </motion.main>
    </div>
  );
}

