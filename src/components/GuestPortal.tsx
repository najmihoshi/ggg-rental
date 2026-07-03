import { useState } from 'react';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { RentalBooking } from '../types';
import { Search, Music, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function GuestPortal() {
  const [orderId, setOrderId] = useState('');
  const [booking, setBooking] = useState<RentalBooking | null>(null);

  const handleTrack = async () => {
    const docRef = doc(db, 'bookings', orderId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      setBooking({ id: docSnap.id, ...docSnap.data() } as RentalBooking);
    } else {
      alert('Order not found');
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Search className="text-brand-pink" /> Track Your Booking
        </h2>
        <div className="flex gap-2">
          <input 
            value={orderId} 
            onChange={e => setOrderId(e.target.value)} 
            placeholder="Enter Order ID..." 
            className="flex-1 bg-zinc-950 border border-zinc-800 rounded-full px-5 py-3 outline-none focus:border-brand-pink"
          />
          <button onClick={handleTrack} className="bg-brand-pink text-white px-6 py-3 rounded-full font-bold hover:bg-pink-600 transition-colors">
            Track
          </button>
        </div>
      </div>

      {booking && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-4"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Music className="text-brand-cyan" /> Order Status
            </h3>
            <span className={`px-4 py-1 rounded-full font-bold uppercase text-xs ${
              booking.paymentStatus === 'approved' ? 'bg-emerald-950 text-emerald-400' : 
              booking.paymentStatus === 'declined' ? 'bg-red-950 text-red-400' : 'bg-amber-950 text-amber-400'
            }`}>
              {booking.paymentStatus}
            </span>
          </div>
          <div className="flex gap-4 items-center text-sm text-zinc-400">
            <Clock className="w-4 h-4" />
            <span>Booking ID: <span className="font-mono text-zinc-200">{booking.id}</span></span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
