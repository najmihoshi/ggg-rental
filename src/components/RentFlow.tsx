import React, { useState } from 'react';
import { CustomerInfo } from '../types';
import { motion } from 'motion/react';

export default function RentFlow() {
  const [step, setStep] = useState(1);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    fullName: '',
    phoneNumber: '',
    communityType: 'IIUM',
    organizationName: '',
    programName: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  return (
    <div className="max-w-xl mx-auto bg-zinc-900 border border-zinc-800 p-8 rounded-3xl">
      <h2 className="text-2xl font-bold mb-6 text-brand-indigo">Rental Application - Step {step}</h2>
      {step === 1 && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            required 
            placeholder="Full Name" 
            className="w-full bg-zinc-950 border border-zinc-800 rounded-full px-5 py-3 outline-none focus:border-brand-indigo"
            value={customerInfo.fullName}
            onChange={e => setCustomerInfo({...customerInfo, fullName: e.target.value})}
          />
          <input 
            required 
            placeholder="Phone Number" 
            className="w-full bg-zinc-950 border border-zinc-800 rounded-full px-5 py-3 outline-none focus:border-brand-indigo"
            value={customerInfo.phoneNumber}
            onChange={e => setCustomerInfo({...customerInfo, phoneNumber: e.target.value})}
          />
          <select 
            className="w-full bg-zinc-950 border border-zinc-800 rounded-full px-5 py-3 outline-none focus:border-brand-indigo"
            value={customerInfo.communityType}
            onChange={e => setCustomerInfo({...customerInfo, communityType: e.target.value as 'IIUM' | 'NON-IIUM'})}
          >
            <option value="IIUM">IIUM</option>
            <option value="NON-IIUM">NON-IIUM</option>
          </select>
          <input 
            required 
            placeholder="Organization Name" 
            className="w-full bg-zinc-950 border border-zinc-800 rounded-full px-5 py-3 outline-none focus:border-brand-indigo"
            value={customerInfo.organizationName}
            onChange={e => setCustomerInfo({...customerInfo, organizationName: e.target.value})}
          />
          <input 
            required 
            placeholder="Name of Program" 
            className="w-full bg-zinc-950 border border-zinc-800 rounded-full px-5 py-3 outline-none focus:border-brand-indigo"
            value={customerInfo.programName}
            onChange={e => setCustomerInfo({...customerInfo, programName: e.target.value})}
          />
          <button type="submit" className="w-full bg-brand-indigo text-white py-3 rounded-full font-bold hover:bg-indigo-600 transition-colors">Next</button>
        </form>
      )}
      {step === 2 && (
        <p>Choose items (Next Step)...</p>
      )}
    </div>
  );
}
