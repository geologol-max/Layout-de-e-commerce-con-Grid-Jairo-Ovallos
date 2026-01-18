
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white border border-gray-100 flex flex-col shadow-sm overflow-hidden transition-all duration-300 ease-in-out transform hover:scale-[1.03] hover:shadow-2xl hover:shadow-violet-200/50 z-0 hover:z-10 cursor-pointer rounded-lg">
      <div className="flex-grow flex items-center justify-center p-6 bg-white relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-50/20 to-fuchsia-50/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="max-h-48 object-contain transition-transform duration-500 group-hover:scale-110 relative z-10"
        />
      </div>
      
      <div className="p-5 flex flex-col items-center border-t border-gray-50 bg-white">
        <h3 className="font-bold text-gray-900 text-center text-lg">{product.name}</h3>
        <p className="text-violet-600 font-black text-lg mt-1">
          $ {product.price.toLocaleString('es-CL')}
        </p>
      </div>

      <button className="bg-fuchsia-600 text-white py-4 text-xs font-black uppercase tracking-widest hover:bg-fuchsia-500 transition-all duration-300 active:scale-95 shadow-lg shadow-fuchsia-200">
        Agregar al Carrito
      </button>
    </div>
  );
};

export default ProductCard;
