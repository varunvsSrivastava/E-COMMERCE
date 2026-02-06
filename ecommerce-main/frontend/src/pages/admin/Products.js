import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Layout from '../../components/Layout';
import { toast } from 'react-toastify';

function Products() {
    const [products, setProducts] = useState([]);

    const getAllSellers = async () => {
        try {
            const res = await axios.get('/api/v1/user/get-all-products')
            if (res.data.success) {
                setProducts(res.data.products);
            }
        }
        catch (error) {
            console.log(error)
        }
    }

    const handleDelete = async (productId) => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return alert('Please login as admin to delete');
            const res = await axios.post('/api/v1/admin/delete-product', { productId }, { headers: { Authorization: `Bearer ${token}` } });
            if (res.data.success) {
                toast.success('Product deleted');
                getAllSellers();
            }
        } catch (error) {
            console.error('Delete product error:', error);
            const serverMsg = error?.response?.data?.message || (error?.response?.data ? JSON.stringify(error.response.data) : null);
            toast.error(serverMsg || error.message || 'Error deleting product');
        }
    }

    useEffect(() => {
        getAllSellers();
    }, []);

    return (
        <Layout>
            <h1 className="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-white">Products</h1>
            <div className="relative overflow-x-auto">
                {
                    products.length === 0 ? (<div className='container'>No Products</div>) :
                        (<table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                    <th scope="col" className="px-6 py-3">
                                        Product name
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Product description
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        category
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Sub category
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        price
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        count
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Rating
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    products && products.map((product) => (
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
                                                {product.count}
                                            </td>
                                            <td className="px-6 py-4">&nbsp;</td>
                                            <td className="px-6 py-4">
                                                <button onClick={() => handleDelete(product._id)} className="text-white bg-red-600 px-3 py-1 rounded">Delete</button>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>)
                }
            </div>
        </Layout>
    )
}

export default Products