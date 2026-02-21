import { ArrowLeft, History, Home, Menu, MoreVertical, Plus, Search, ShoppingCart, User } from 'lucide-react';
import { useState } from 'react';

// --- COMPONENTES DE APOYO ---

const IconButton = ({ icon: Icon, label, active }) => (
  <div className="flex flex-col items-center gap-1 cursor-pointer">
    <div className={`p-3 rounded-full ${active ? 'bg-orange-700 text-white' : 'bg-white text-orange-800 border border-gray-100 shadow-sm'}`}>
      <Icon size={24} />
    </div>
    <span className={`text-xs ${active ? 'text-orange-800 font-bold' : 'text-gray-500'}`}>{label}</span>
  </div>
);

const ProductItem = ({ name, desc, price, image }) => (
  <div className="flex items-center bg-white p-3 rounded-xl mb-3 shadow-sm border border-gray-50">
    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
      <img src={image} alt={name} className="w-full h-full object-cover" />
    </div>
    <div className="ml-4 flex-grow">
      <div className="flex justify-between items-start">
        <h4 className="font-bold text-gray-800 leading-tight">{name}</h4>
        <span className="font-bold text-gray-800">${price}</span>
      </div>
      <p className="text-xs text-gray-400 mt-1 leading-snug">{desc}</p>
    </div>
    <div className="ml-2 bg-orange-700 text-white rounded-full p-1 cursor-pointer">
      <Plus size={18} />
    </div>
  </div>
);

// --- PANTALLAS ---

const MenuView = ({ setPage }) => (
  <div className="pb-24">
    {/* Header */}
    <div className="flex justify-between items-center p-4">
      <Menu className="text-gray-700" />
      <div className="flex items-center gap-2">
        <div className="bg-orange-500 p-1 rounded-md text-white">🍔</div>
        <h1 className="text-xl font-extrabold text-gray-800">QuickBite</h1>
      </div>
      <MoreVertical className="text-gray-700" />
    </div>

    {/* Search */}
    <div className="px-4 mb-6">
      <div className="flex items-center bg-gray-100 p-3 rounded-xl gap-3">
        <Search className="text-gray-400" size={20} />
        <input className="bg-transparent outline-none text-sm w-full" placeholder="Craving something specific?" />
      </div>
    </div>

    {/* Banners Horizontales */}
    <div className="flex gap-4 overflow-x-auto px-4 mb-8 no-scrollbar">
      <div className="min-w-[200px] bg-orange-400 p-4 rounded-2xl text-white relative h-32 flex flex-col justify-center">
        <h2 className="text-2xl font-black leading-tight">50% OFF<br/><span className="text-sm font-normal">Your First Order</span></h2>
      </div>
      <div className="min-w-[200px] bg-amber-600 p-4 rounded-2xl text-white relative h-32 flex flex-col justify-center">
        <h2 className="text-lg font-bold leading-tight">New Spicy<br/>Chicken<br/><span className="text-sm font-normal text-amber-100">Sandwich</span></h2>
        <div className="absolute right-2 bottom-2 w-16 h-12 bg-white/20 rounded-lg backdrop-blur-sm"></div>
      </div>
    </div>

    {/* Botones de Categoría */}
    <div className="flex justify-around px-4 mb-8">
      <IconButton icon={Home} label="Menu" active />
      <IconButton icon={History} label="Order History" />
      <IconButton icon={User} label="Account" />
    </div>

    {/* Tabs de Comida */}
    <div className="flex gap-8 px-6 border-b border-gray-100 mb-6 font-semibold text-gray-400 text-sm">
      <span className="text-black border-b-2 border-orange-600 pb-2">Burgers</span>
      <span>Fries & Sides</span>
      <span>Chickens</span>
    </div>

    {/* Lista de Productos */}
    <div className="px-4">
      <ProductItem name="Classic Cheeseburger" desc="Beef patty, cheddar, tomato, special sauce" price="5.99" image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200" />
      <ProductItem name="Thicken Burger" desc="Two patty, lettuce, tomato, special sauce" price="7.49" image="https://images.unsplash.com/photo-1550547660-d9450f859349?w=200" />
      <ProductItem name="Baconator" desc="Beef patty, lettuce, cheese, BBQ sauce" price="7.49" image="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=200" />
    </div>

    {/* Navbar Inferior */}
    <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-100 p-4 flex justify-around items-center">
      <Home className="text-orange-700" onClick={() => setPage('menu')} />
      <div className="relative" onClick={() => setPage('cart')}>
        <ShoppingCart className="text-gray-400" />
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">1</span>
      </div>
      <History className="text-gray-400" />
      <User className="text-gray-400" />
    </div>
  </div>
);

const CartView = ({ setPage }) => (
  <div className="bg-gray-50 min-h-screen">
    {/* Header Carrito */}
    <div className="bg-orange-800 text-white p-6 rounded-b-[40px] relative">
      <div className="flex justify-between items-center mb-6">
        <ArrowLeft onClick={() => setPage('menu')} className="cursor-pointer" />
        <div className="relative">
          <ShoppingCart size={24} />
          <span className="absolute -top-2 -right-2 bg-white text-orange-800 text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">3</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-white/20 rounded-xl overflow-hidden">
          <img src="https://images.unsplash.com/photo-1610614819513-58e34989848b?w=200" alt="Family" className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-xl font-bold italic">Family Chicken Dealch</h2>
          <p className="text-orange-200 text-sm">Cenduich</p>
        </div>
      </div>
    </div>

    {/* Progress Tracking */}
    <div className="flex justify-around p-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
      <div className="flex flex-col items-center gap-2 text-orange-700">
        <div className="bg-orange-100 p-2 rounded-lg"><Home size={18} /></div>
        Preparing
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="bg-gray-200 p-2 rounded-lg"><ShoppingCart size={18} /></div>
        Quality Check
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="bg-gray-200 p-2 rounded-lg"><User size={18} /></div>
        Retrieve
      </div>
    </div>

    {/* Resumen de Orden */}
    <div className="mx-6 bg-white rounded-3xl p-6 shadow-xl shadow-orange-100/50 border border-gray-100">
      <div className="flex justify-between mb-4 border-b border-gray-50 pb-2">
        <span className="font-bold">Pickup</span>
        <span className="font-bold text-gray-700">$5.99</span>
      </div>
      <div className="flex justify-between mb-4 border-b border-gray-50 pb-2 text-sm">
        <div className="text-gray-700">
           <p className="font-bold">Pickup</p>
           <p className="text-gray-400 text-xs">Classic Cheeseburger (Double)</p>
        </div>
        <span className="font-bold text-gray-700">$3.99</span>
      </div>
      <div className="flex justify-between mb-4 text-sm font-bold text-gray-700">
        <span>Drinks</span>
        <span>$3.49</span>
      </div>
      <div className="flex justify-between mb-4 text-sm font-bold text-gray-700">
        <span>Cola (Regular)</span>
        <span>$2.29</span>
      </div>
      
      <div className="mt-8 pt-4 border-t-2 border-dashed border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <div className="text-gray-400 font-bold">Subtotal <br/> <span className="text-[10px]">Substat, Tax</span></div>
          <div className="text-right">
            <span className="text-orange-700 font-bold">Total</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 mb-6 bg-gray-50 p-2 rounded-xl">
          <div className="bg-orange-600 p-1 rounded text-white text-[8px] font-bold">VISA</div>
          <span className="text-xs text-gray-400">G-Pay | **** 4432</span>
        </div>

        <button className="w-full bg-orange-700 text-white py-4 rounded-xl font-bold shadow-lg shadow-orange-200 hover:bg-orange-800 transition-colors">
          Add to Cart Checkout
        </button>
      </div>
    </div>
  </div>
);

export default function App() {
  const [page, setPage] = useState('menu');

  return (
    <div className="flex justify-center bg-gray-200">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative overflow-hidden font-sans">
        {page === 'menu' ? <MenuView setPage={setPage} /> : <CartView setPage={setPage} />}
      </div>
    </div>
  );
}