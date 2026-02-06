import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { toast } from 'react-toastify';

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(stored);
  }, []);

  const save = (nextCart) => {
    setCart(nextCart);
    localStorage.setItem('cart', JSON.stringify(nextCart));
  }

  const changeQty = (id, delta) => {
    const next = cart.map(item => {
      if (item._id === id) {
        const qty = Math.max(1, (item.qty || 1) + delta);
        return { ...item, qty };
      }
      return item;
    });
    save(next);
  }

  const removeItem = (id) => {
    const next = cart.filter(i => i._id !== id);
    save(next);
  }

  const totalAmount = cart.reduce((s, it) => s + (parseFloat(it.price || 0) * (it.qty || 1)), 0);

  const checkout = async () => {
    if (!cart.length) return toast.error('Cart is empty');
    
    const confirmed = window.confirm(`Total amount: ₹${totalAmount.toFixed(2)}\n\nDo you want to place the order?`);
    if (!confirmed) return;

    try {
      const apiBase = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8081';
      const response = await fetch(`${apiBase}/api/v1/user/order`, {
        method: 'POST',
        body: JSON.stringify({ 
          items: cart.map(item => ({
            productId: item._id,
            name: item.name,
            price: item.price,
            qty: item.qty || 1
          })),
          totalAmount 
        }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const result = await response.json();
      if (result.success) {
        toast.success('Order placed successfully!');
        save([]);
      } else {
        toast.error(result.message || 'Failed to place order');
      }
    } catch (error) {
      console.error(error);
      toast.error('Checkout error');
    }
  }

  return (
    <Layout>
      <div className="min-h-screen pt-6 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-2">
              Shopping Cart
            </h2>
            <p className="text-gray-600">{cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart</p>
          </div>
          
          {cart.length === 0 ? (
            <div className="card-elegant p-12 text-center">
              <div className="text-8xl mb-6">🛒</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h3>
              <p className="text-gray-600 mb-8 text-lg">Looks like you haven't added anything to your cart yet</p>
              <a href="/" className="inline-block bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                Start Shopping
              </a>
            </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {cart.map(item => (
                <div key={item._id} className="card-elegant p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <img src={item.imageUrl} alt={item.name} className="w-32 h-32 object-cover rounded-xl shadow-md" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h3>
                      <p className="text-gray-600 mb-4">₹{item.price} per item</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center border-2 border-amber-200 rounded-lg overflow-hidden">
                          <button onClick={() => changeQty(item._id, -1)} className="px-4 py-2 bg-amber-50 hover:bg-amber-100 text-gray-700 font-bold transition-colors">
                            <i className="fa-solid fa-minus"></i>
                          </button>
                          <div className="px-6 py-2 bg-white font-bold text-gray-800">{item.qty || 1}</div>
                          <button onClick={() => changeQty(item._id, 1)} className="px-4 py-2 bg-amber-50 hover:bg-amber-100 text-gray-700 font-bold transition-colors">
                            <i className="fa-solid fa-plus"></i>
                          </button>
                        </div>
                        <button onClick={() => removeItem(item._id)} className="text-red-500 hover:text-red-700 font-semibold flex items-center gap-2 transition-colors">
                          <i className="fa-solid fa-trash"></i>
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500 mb-1">Subtotal</p>
                      <p className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                        ₹{((parseFloat(item.price) || 0) * (item.qty || 1)).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="lg:col-span-1">
              <div className="card-elegant p-6 sticky top-24">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </div>
                  <div className="border-t-2 border-amber-100 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-gray-800">Total</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                        ₹{totalAmount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
                <button onClick={checkout} className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                  <i className="fa-solid fa-lock"></i>
                  Proceed to Checkout
                </button>
                <p className="text-center text-sm text-gray-500 mt-4">
                  <i className="fa-solid fa-shield-halved text-green-600"></i> Secure checkout
                </p>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </Layout>
  );
}

export default Cart;
