import React, { useEffect, useState, useMemo } from "react";
import Layout from "./../components/Layout";
import axios from 'axios';
import { Link } from "react-router-dom";
import { toast } from 'react-toastify';
import { useLocation } from 'react-router-dom';

const Home = () => {
  const [products, setProducts] = useState([]);
  const location = useLocation();
  const query = useMemo(() => new URLSearchParams(location.search).get('q') || '', [location.search]);
  const getAllProducts = async () => {
    try {
      const res = await axios.get('/api/v1/user/get-all-products');
      if (res.data.success) {
        setProducts(res.data.products);
      }
    }
    catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getAllProducts();
  }, [])

  const filtered = useMemo(() => {
    if (!query) return products;
    return products.filter(p => p.name && p.name.toLowerCase().includes(query.toLowerCase()));
  }, [products, query]);

  return (
    <Layout >
      <div className="min-h-screen pt-6 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-4">
              Welcome to eCommerce
            </h1>
            <p className="text-gray-600 text-lg">Discover amazing products at great prices</p>
          </div>
          
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🛍️</div>
              <h3 className="text-2xl font-semibold text-gray-700 mb-2">No products found</h3>
              <p className="text-gray-500">Try adjusting your search</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product) =>
              (<Link to={`/products/${product._id}`} key={product._id} className="card-elegant overflow-hidden group">
                  <div className="relative overflow-hidden">
                    <img className="h-64 w-full object-cover group-hover:scale-110 transition-transform duration-500" src={product.imageUrl} alt={product.name} />
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      ₹{product.price}
                    </div>
                  </div>
                <div className="p-6">
                    <h5 className="text-xl font-bold text-gray-800 mb-2 min-h-[3rem]">{product.name}</h5>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description || 'Quality product at an amazing price'}</p>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-500">Price</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">₹{product.price}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {product.productLink && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            window.open(product.productLink, '_blank', 'noopener,noreferrer');
                          }}
                          className="border border-amber-300 text-amber-700 hover:bg-amber-50 font-semibold rounded-lg text-sm px-3 py-2 transition-all"
                        >
                          View
                        </button>
                      )}
                      <button onClick={(e) => {
                      e.preventDefault();
                      const prod = product;
                      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
                      const exists = cart.find(p => p._id === prod._id);
                      if (exists) {
                        exists.qty = (exists.qty || 1) + 1;
                      } else {
                        cart.push({ _id: prod._id, name: prod.name, price: prod.price, imageUrl: prod.imageUrl, qty: 1 });
                      }
                      localStorage.setItem('cart', JSON.stringify(cart));
                      toast.success('Added to cart! 🛒');
                      window.dispatchEvent(new Event('storage'));
                    }} className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold rounded-lg text-sm px-4 py-3 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-2">
                      <i className="fa-solid fa-cart-plus"></i>
                      Add
                    </button>
                    </div>
                  </div>
                </div>
              </Link>))
              }
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Home;