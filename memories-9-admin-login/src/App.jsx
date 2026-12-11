import React from 'react';
import HeroShowcase from './components/HeroShowcase';
import LoginFormPanel from './components/LoginFormPanel';

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#FAF8F4] text-[#2B241D]">
      <HeroShowcase />
      <LoginFormPanel />
    </div>
  );
}
