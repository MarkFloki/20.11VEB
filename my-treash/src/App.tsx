import React, { useState, useEffect } from 'react';
import './App.css';

function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

interface Product {
  title: string;
  price: string;
  image: string;
  isNew?: boolean;
}

interface ProductCardProps extends Product {
  onBuy: (product: Product) => void;
}

function ProductCard({ title, price, image, isNew, onBuy }: ProductCardProps) {
  return (
    <div className="card">
      <div className="card-info">
        {isNew && <span className="label-new">NEW</span>}
        <h3 className="card-title" title={title}>{title}</h3>
        <div className="card-price">
          <span className="price-val">{price}</span>
          <span className="price-cur">грн</span>
        </div>
        <div className="card-actions">
          <button className="btn-buy" onClick={() => onBuy({ title, price, image, isNew })}>
            Купити
          </button>
          <button className="btn-compare">
             {}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M7 15h0" /><path d="M17 15h0" /></svg>
          </button>
        </div>
      </div>
      <div className="card-image">
        <img src={image} alt={title} />
      </div>
    </div>
  );
}

function App() {
  const [cart, setCart] = useLocalStorage<Product[]>('shopping-cart', []);
  const [isCartOpen, setIsCartOpen] = useState(false); 

  const handleAddToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  const handleRemoveFromCart = (indexToRemove: number) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const totalPrice = cart.reduce((sum, item) => {
    const priceNumber = parseInt(item.price.replace(/\s/g, ''));
    return sum + priceNumber;
  }, 0);

  const products = [
    { title: 'Чохол BMW iPhone 15 Pro Max 6.7" black hardcase...', price: '1 780', image: 'https://yellow.ua/media/catalog/product/cache/9/image/508x508/9df78eab33525d08d6e5fb8d27136e95/5/1/51z9jjq3ahl._ac_.jpg', isNew: true },
    { title: 'Навушники Realme Buds Air 7 Pro (Glory Beige)', price: '3 449', image: 'https://yellow.ua/media/catalog/product/cache/9/image/508x508/9df78eab33525d08d6e5fb8d27136e95/r/e/realmbuds-air7-pro-beige-03-1024x1024.jpg', isNew: true },
    { title: 'Смартфон Honor 90 8/256GB Black (UA)', price: '16 949', image: 'https://yellow.ua/media/catalog/product/cache/9/image/508x508/9df78eab33525d08d6e5fb8d27136e95/h/e/hehva8sb3k1_1.jpg', isNew: true },
    { title: 'Ноутбук Xiaomi Redmi Book 16 2025 16/512GB...', price: '34 749', image: 'https://yellow.ua/media/catalog/product/cache/9/image/508x508/9df78eab33525d08d6e5fb8d27136e95/1/2/12121212.jpg', isNew: true },
    { title: 'Стайлер Dyson Airwrap i.d. HS08 Complete Long...', price: '24 199', image: 'https://yellow.ua/media/catalog/product/cache/9/image/508x508/9df78eab33525d08d6e5fb8d27136e95/3/6/36_600_4.jpg', isNew: true },
    { title: 'Ноутбук HP Victus 15-fb2724nw (B4MD6EA)', price: '27 899', image: 'https://yellow.ua/media/catalog/product/cache/9/image/508x508/9df78eab33525d08d6e5fb8d27136e95/q/i/qiehj3tw8h3sys3qlfj3k8sje8y5e4ur.jpg', isNew: true },
  ];

  return (
    <div className="container">
      {}
      <div className="header-row">
        <h1 className="page-title">Новинки</h1>
        
        {}
        <button className="cart-trigger-btn" onClick={() => setIsCartOpen(true)}>
          🛒 Cart ({cart.length})
        </button>
      </div>
      
      {}
      <div className="grid">
        {products.map((p, i) => (
          <ProductCard key={i} {...p} onBuy={handleAddToCart} />
        ))}
      </div>

      {}
      {isCartOpen && (
        <div className="modal-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            
            <div className="modal-header">
              <h2>Кошик</h2>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>×</button>
            </div>

            <div className="cart-list">
              {cart.length === 0 ? (
                <p style={{textAlign: 'center', padding: '20px'}}>Кошик порожній</p>
              ) : (
                cart.map((item, index) => (
                  <div key={index} className="cart-item">
                    {}
                    <img src={item.image} alt={item.title} className="cart-item-img" />
                    
                    {}
                    <div className="cart-item-info">
                      <div className="cart-item-title">{item.title}</div>
                      <div className="cart-item-price">{item.price} грн</div>
                    </div>

                    {}
                    <button className="btn-delete" onClick={() => handleRemoveFromCart(index)}>
                      Видалити
                    </button>
                  </div>
                ))
              )}
            </div>

            {}
            <div className="cart-footer">
              <span className="total-label">Всього:</span>
              <span className="total-price">{totalPrice.toLocaleString()} грн</span>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default App;