import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';
import { useNavigate } from 'react-router-dom';

function MyProducts() {
    const [sellerProducts, setSellerProducts] = useState([]);
    const navigate = useNavigate();
    const getAllProducts = async () => {
        try {
            const res = await axios.get('/api/v1/seller/get-all-seller-products', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            if (res.data.success) {
                setSellerProducts(res.data.products);
            }
        }
        catch (error) {
            console.log(error)
        }
    }

    const handleDeleteProduct = async (productId) => {
        try {
            const res = await axios.post('/api/v1/seller/delete-product', { productId }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            if (res.data.success) {
                toast.success(res.data.message);
                getAllProducts();
            }
        }
        catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || error.message || 'Error deleting product');
        }
    }

    const handleEditor = (productId) => {
        const product = sellerProducts.find((p) => p?._id === productId);
        if (!product) return toast.error('Product not found');
        navigate('/seller/add-product', { state: { product } });
    }

    // Edit now handled in AddProduct page via navigation state

    useEffect(() => {
        getAllProducts();
    }, []);

    return (
        <Layout>
            <h1 className="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-white">My products</h1>
            <div className="relative overflow-x-auto">
                {
                    sellerProducts.length === 0 ? (<div className='container'>No products</div>) :
                        (<table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                    <th scope="col" className="px-6 py-3">
                                        Product name
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        description
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        category
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Sub category
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        name
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {sellerProducts && sellerProducts.map((product) => (
                                    <tr key={product._id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                            {product.name}
                                        </th>
                                        <td className="px-6 py-4">
                                            {product.description}
                                        </td>
                                        <td className="px-6 py-4">
                                            {product.category}
                                        </td>
                                        <td className="px-6 py-4">
                                            {product.subCategory}
                                        </td>
                                        <td className="px-6 py-4">
                                            {product.price}
                                        </td>
                                        <td className="px-6 py-4">
                                            <button onClick={() => handleDeleteProduct(product._id)} type="button" className="focus:outline-none text-white bg-green-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900">Delete</button>
                                            <button onClick={() => handleEditor(product._id)} type="button" className="focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-900">Edit</button>
                                        </td>
                                    </tr>))}
                            </tbody>
                        </table>)
                }
            </div>
            {/* Editing moved to AddProduct page */}
        </Layout >
    )
}

export default MyProducts