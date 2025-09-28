import React from 'react';
import { LaCafLogo } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="text-left">
      <div className="flex items-end gap-2">
        <LaCafLogo className="w-20 -mb-2" />
        <h1 className="text-2xl font-extrabold text-[#2A324B]">
          Améliorateur d'Image
        </h1>
      </div>
      <p className="mt-2 text-sm text-slate-600">
        Téléchargez une image, décrivez les améliorations, et laissez l'IA opérer sa magie.
      </p>
    </header>
  );
};

export default Header;