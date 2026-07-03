import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, addDoc, deleteDoc, updateDoc, doc } from 'firebase/firestore';
import { InventoryItem, RentalBooking } from '../types';
import { Package, History, LayoutList, LogIn, Edit2, Save } from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'catalog' | 'pending' | 'inprogress' | 'history'>('catalog');
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [bookings, setBookings] = useState<RentalBooking[]>([]);
  const [newItem, setNewItem] = useState({ name: '', category: 'other' as 'clothes' | 'projector' | 'table_cloth' | 'other', pricePerDay: 0, stockQuantity: 0 });
  const [editPriceId, setEditPriceId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState(0);

  useEffect(() => {
    if (isLoggedIn) {
      const fetchData = async () => {
        const itemsSnapshot = await getDocs(collection(db, 'inventory'));
        setItems(itemsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as InventoryItem)));
        const bookingsSnapshot = await getDocs(collection(db, 'bookings'));
        setBookings(bookingsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RentalBooking)));
      };
      fetchData();
    }
  }, [isLoggedIn]);

  const addItem = async () => {
    const docRef = await addDoc(collection(db, 'inventory'), newItem);
    setItems([...items, { ...newItem, id: docRef.id }]);
    setNewItem({ name: '', category: 'other', pricePerDay: 0, stockQuantity: 0 });
  };
  
  const removeItem = async (id: string) => {
    await deleteDoc(doc(db, 'inventory', id));
    setItems(items.filter(i => i.id !== id));
  };

  const updatePrice = async (id: string) => {
    await updateDoc(doc(db, 'inventory', id), { pricePerDay: editPrice });
    setItems(items.map(i => i.id === id ? { ...i, pricePerDay: editPrice } : i));
    setEditPriceId(null);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'admin@gmail.com' && password === 'admin999') {
      setIsLoggedIn(true);
    } else {
      alert('Invalid credentials');
    }
  };

  if (!isLoggedIn) {
    return (
      <form onSubmit={handleLogin} className="max-w-md mx-auto bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2"><LogIn /> Admin Login</h2>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full bg-zinc-950 border border-zinc-800 rounded-full px-5 py-3" />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full bg-zinc-950 border border-zinc-800 rounded-full px-5 py-3" />
        <button type="submit" className="w-full bg-brand-indigo text-white py-3 rounded-full font-bold">Login</button>
      </form>
    );
  }

  const tabs = [
    { id: 'catalog', name: 'Catalog', icon: Package },
    { id: 'pending', name: 'Pending Orders', icon: LayoutList },
    { id: 'inprogress', name: 'In Progress', icon: LayoutList },
    { id: 'history', name: 'History', icon: History },
  ] as const;

  return (
    <div className="space-y-8">
      <div className="flex gap-2">
        {tabs.map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-2 rounded-full flex items-center gap-2 transition-all ${activeTab === tab.id ? 'bg-zinc-800 text-white' : 'text-zinc-500'}`}
          >
            <tab.icon className="w-4 h-4" /> {tab.name}
          </button>
        ))}
      </div>
      
      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
        <h3 className="text-xl font-bold mb-4">{tabs.find(t => t.id === activeTab)?.name}</h3>
        {activeTab === 'catalog' && (
          <div className="space-y-4">
            <div className="flex gap-2">
              <input value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} placeholder="Item Name" className="flex-1 bg-zinc-950 border border-zinc-800 rounded-full px-4 py-2" />
              <input type="number" value={newItem.pricePerDay} onChange={e => setNewItem({...newItem, pricePerDay: Number(e.target.value)})} placeholder="Price" className="w-24 bg-zinc-950 border border-zinc-800 rounded-full px-4 py-2" />
              <button onClick={addItem} className="bg-brand-indigo text-white px-6 rounded-full">Add</button>
            </div>
            {items.map(item => (
              <div key={item.id} className="flex justify-between items-center bg-zinc-800 p-4 rounded-xl">
                <div>
                  <span className="font-bold">{item.name}</span>
                  {editPriceId === item.id ? (
                    <input type="number" value={editPrice} onChange={e => setEditPrice(Number(e.target.value))} className="w-20 ml-2 bg-zinc-950 p-1" />
                  ) : (
                    <span className="ml-2 text-zinc-400">RM {item.pricePerDay} / day</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {editPriceId === item.id ? (
                    <button onClick={() => updatePrice(item.id)} className="text-emerald-400"><Save className="w-5 h-5" /></button>
                  ) : (
                    <button onClick={() => { setEditPriceId(item.id); setEditPrice(item.pricePerDay); }} className="text-zinc-500"><Edit2 className="w-5 h-5" /></button>
                  )}
                  <button onClick={() => removeItem(item.id)} className="text-red-400">Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {activeTab !== 'catalog' && <p>Content for {activeTab} goes here.</p>}
      </div>
    </div>
  );
}

