import React from 'react';

interface HeaderProps {
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="sticky top-0 bg-blue-600 text-white p-4 shadow-md z-40">
      <div className="max-w-lg mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold">{title}</h1>
        <div className="w-8 h-8 rounded-full bg-blue-400 flex items-center justify-center font-bold text-xs">
          SL
        </div>
      </div>
    </header>
  );
};
