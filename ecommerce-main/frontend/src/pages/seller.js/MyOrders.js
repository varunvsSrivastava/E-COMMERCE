import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { showLoading, hideLoading } from '../../redux/features/alertSlice';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loadingState, setLoadingState] = useState(true);
    const [isFetching, setIsFetching] = useState(false);
    const dispatch = useDispatch();
    const hasFetchedRef = useRef(false);

    console.log('MyOrders rendering, orders length:', orders.length, 'loadingState:', loadingState);

    const getSellerOrders = async () => {
        if (isFetching) return; 
        
        try {
            setIsFetching(true);
            setLoadingState(true);
            dispatch(showLoading());
            
            console.log('Fetching seller orders...');
            const res = await axios.get('/api/v1/seller/get-seller-orders', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            
            console.log('API Response:', res);
            console.log('Response data:', res.data);
            
            dispatch(hideLoading());
            if (res.data.success) {
                console.log('Orders fetched successfully:', res.data.orders);
                setOrders(res.data.orders || []);
            } else {
                console.log('Failed to fetch orders:', res.data.message);
                toast.error(res.data.message || 'Failed to fetch orders');
                setOrders([]);
            }
        } catch (error) {
            dispatch(hideLoading());
            console.log('Error fetching orders:', error);
            console.log('Error response:', error.response?.data);
            toast.error(error.response?.data?.message || 'Failed to fetch orders');
            setOrders([]);
        } finally {
            setLoadingState(false);
            setIsFetching(false);
        }
    };

    useEffect(() => {
        if (!hasFetchedRef.current) {
            hasFetchedRef.current = true;
            getSellerOrders();
        }
    }, []);

    const updateOrderStatus = async (orderId, newStatus) => {
        if (isFetching) return; 
        
        try {
            setIsFetching(true);
            dispatch(showLoading());
            const res = await axios.post('/api/v1/seller/update-order-status', 
                { orderId, status: newStatus },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            dispatch(hideLoading());
            if (res.data.success) {
                toast.success('Order status updated');
                getSellerOrders(); 
            } else {
                toast.error(res.data.message || 'Failed to update status');
            }
        } catch (error) {
            dispatch(hideLoading());
            console.log('Error updating status:', error);
            toast.error('Failed to update order status');
        } finally {
            setIsFetching(false);
        }
    };

    if (loadingState) {
        return (
            <Layout>
                <div className='min-h-screen bg-white dark:bg-gray-900 mt-16 p-4 flex items-center justify-center'>
                    <div className='text-center'>
                        <div className='inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600'></div>
                        <p className='mt-4 text-gray-600 dark:text-gray-400'>Loading orders...</p>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className='min-h-screen pt-6 pb-12 px-4'>
                <div className='max-w-6xl mx-auto'>
                    <div className="mb-8">
                        <h1 className='text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-2'>My Orders</h1>
                        <p className="text-gray-600 text-lg">Manage customer orders for your products</p>
                    </div>
                
                {orders && orders.length > 0 ? (
                    <div className='space-y-6'>
                        {orders.map((order) => (
                            <div key={order._id} className='card-elegant p-6'>
                                <div className='flex flex-col md:flex-row justify-between items-start mb-6 gap-4'>
                                    <div>
                                        <h3 className='text-xl font-bold text-gray-800 flex items-center gap-2'>
                                            <i className="fa-solid fa-box text-amber-600"></i>
                                            Order #{order._id.slice(-8).toUpperCase()}
                                        </h3>
                                        <p className='text-sm text-gray-600 mt-1 flex items-center gap-2'>
                                            <i className="fa-solid fa-calendar"></i>
                                            {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} 
                                            {' at '}
                                            {new Date(order.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                    <div className='flex items-center gap-3'>
                                        <span className={`px-4 py-2 rounded-full text-sm font-bold shadow-md ${
                                            order.status === 'pending' ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900' :
                                            order.status === 'shipped' ? 'bg-gradient-to-r from-blue-400 to-blue-500 text-blue-900' :
                                            order.status === 'delivered' ? 'bg-gradient-to-r from-green-400 to-green-500 text-green-900' :
                                            'bg-gradient-to-r from-red-400 to-red-500 text-red-900'
                                        }`}>
                                            <i className={`fa-solid ${
                                                order.status === 'pending' ? 'fa-clock' :
                                                order.status === 'shipped' ? 'fa-truck' :
                                                order.status === 'delivered' ? 'fa-check-circle' :
                                                'fa-times-circle'
                                            } mr-2`}></i>
                                            {order.status.toUpperCase()}
                                        </span>
                                        <select
                                            value={order.status}
                                            onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                                            className='px-4 py-2 border-2 border-amber-200 rounded-lg bg-white text-gray-800 font-semibold hover:border-amber-400 focus:ring-2 focus:ring-amber-500 transition-all'
                                        >
                                            <option value='pending'>Pending</option>
                                            <option value='shipped'>Shipped</option>
                                            <option value='delivered'>Delivered</option>
                                            <option value='cancelled'>Cancelled</option>
                                        </select>
                                    </div>
                                </div>
                                
                                <div className='space-y-3'>
                                    {order.items.map((item, index) => (
                                        <div key={index} className='flex justify-between items-center py-3 px-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-100'>
                                            <div className='flex-1'>
                                                <p className='font-semibold text-gray-800 flex items-center gap-2'>
                                                    <i className="fa-solid fa-tag text-amber-600"></i>
                                                    {item.name}
                                                </p>
                                                <p className='text-sm text-gray-600 mt-1'>Product ID: {item.productId.slice(-8)}</p>
                                            </div>
                                            <div className='text-right'>
                                                <p className='text-sm text-gray-600'>Qty: <span className="font-semibold">{item.qty}</span></p>
                                                <p className='font-bold text-amber-600'>₹{item.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                
                                <div className='mt-6 pt-4 border-t-2 border-amber-100'>
                                    <div className='flex justify-between items-center'>
                                        <span className='text-lg font-semibold text-gray-700'>Total Amount:</span>
                                        <span className='text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent'>₹{order.totalAmount}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className='card-elegant p-12 text-center'>
                        <div className='text-8xl mb-6'>📦</div>
                        <h3 className='text-3xl font-bold text-gray-800 mb-4'>No orders yet</h3>
                        <p className='text-gray-600 text-lg mb-8'>Orders will appear here once customers purchase your products</p>
                    </div>
                )}
                </div>
            </div>
        </Layout>
    );
}

export default MyOrders;
