
import React from 'react';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from './constants';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

const App: React.FC = () => {
  /**
   * REQUERIMIENTO 1:
   * Layout con CSS Grid y grid-template-areas.
   */
  const layoutStyle: React.CSSProperties = {
    display: 'grid',
    minHeight: '100vh',
    gridTemplateColumns: '280px 1fr',
    gridTemplateRows: 'auto 1fr auto',
    gridTemplateAreas: `
      "nav nav"
      "aside main"
      "footer footer"
    `
  };

  return (
    <div style={layoutStyle} className="font-sans">
      <div style={{ gridArea: 'nav' }}>
        <Navbar />
      </div>
      
      <div style={{ gridArea: 'aside' }} className="bg-white border-r border-gray-100 shadow-sm z-10">
        <Sidebar categories={MOCK_CATEGORIES} />
      </div>
      
      <div style={{ gridArea: 'main' }} className="bg-slate-50 p-8">
        <ProductGrid products={MOCK_PRODUCTS} />
      </div>
      
      <div style={{ gridArea: 'footer' }}>
        <Footer />
      </div>
    </div>
  );
};

export default App;
