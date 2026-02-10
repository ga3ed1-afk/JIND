import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import AIChat from './components/AIChat';
import { Product, CartItem, Category } from './types';
import { PRODUCTS } from './constants';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === Category.ALL || product.category === selectedCategory;
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Cart Logic
  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const totalCartAmount = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar 
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onSearch={setSearchQuery}
      />
      
      <main className="flex-grow">
        <Hero 
          selectedCategory={selectedCategory} 
          onCategorySelect={setSelectedCategory} 
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">
              {selectedCategory === Category.ALL ? 'موصى به لك' : selectedCategory}
            </h2>
            <span className="text-sm text-gray-500">
              تم العثور على {filteredProducts.length} منتجات
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-lg shadow-sm">
                <p className="text-gray-500 text-lg">لا توجد منتجات مطابقة لبحثك.</p>
                <button 
                    onClick={() => {
                        setSelectedCategory(Category.ALL);
                        setSearchQuery('');
                    }}
                    className="mt-4 text-orange-500 font-medium hover:underline"
                >
                    مسح التصفية
                </button>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-gray-900 text-white pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
                <h3 className="font-bold text-xl mb-4">جوميا جين</h3>
                <p className="text-gray-400 text-sm">أفضل تجربة تسوق عبر الإنترنت في المنطقة. توصيل سريع، إرجاع سهل.</p>
            </div>
            <div>
                <h4 className="font-bold mb-4">معلومات عنا</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                    <li><a href="#" className="hover:text-white">وظائف</a></li>
                    <li><a href="#" className="hover:text-white">الشروط والأحكام</a></li>
                    <li><a href="#" className="hover:text-white">سياسة الخصوصية</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold mb-4">خدمة العملاء</h4>
                 <ul className="space-y-2 text-sm text-gray-400">
                    <li><a href="#" className="hover:text-white">مركز المساعدة</a></li>
                    <li><a href="#" className="hover:text-white">كيفية الشراء</a></li>
                    <li><a href="#" className="hover:text-white">سياسة الإرجاع</a></li>
                </ul>
            </div>
            <div>
                 <h4 className="font-bold mb-4">تواصل معنا</h4>
                 <div className="flex gap-4">
                     <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">F</div>
                     <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">T</div>
                     <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">I</div>
                 </div>
            </div>
        </div>
        <div className="text-center mt-12 pt-8 border-t border-gray-800 text-sm text-gray-500">
            © 2024 جوميا جين. جميع الحقوق محفوظة.
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
      />

      <AIChat />
    </div>
  );
};

export default App;