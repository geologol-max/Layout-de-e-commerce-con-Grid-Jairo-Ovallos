
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-violet-900 p-6 text-center">
      <p className="text-xs text-cyan-300 font-bold tracking-widest uppercase">
        &copy; {new Date().getFullYear()} MI ECOMMERCE <span className="text-fuchsia-400">DESING & TECH</span> BY GEOLOTECH
      </p>
    </footer>
  );
};

export default Footer;
