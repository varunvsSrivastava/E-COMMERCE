// import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { adminMenu, sellerMenu, userMenu } from '../Data/Data';
import { setUser } from '../redux/features/userSlice';

function Navbar() {

    const navigate = useNavigate();
    const { user } = useSelector(state => state.user);
    const [searchTerm, setSearchTerm] = useState('');
    const [cartCount, setCartCount] = useState(0);

    const dispatch = useDispatch();

    useEffect(() => {
        const updateCartCount = () => {
            const cart = JSON.parse(localStorage.getItem('cart') || '[]');
            const total = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
            setCartCount(total);
        };
        updateCartCount();
        window.addEventListener('storage', updateCartCount);
        const interval = setInterval(updateCartCount, 1000);
        return () => {
            window.removeEventListener('storage', updateCartCount);
            clearInterval(interval);
        };
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        dispatch(setUser(null));
        navigate('/');
    }

    const navMenu = [
        {
            id: 1,
            name: "Home",
            path: '/',
            icon: "fa-solid fa-house"
        },
        {
            id: 2,
            name: "Register",
            path: '/register',
            icon: "fa-solid fa-user-plus"
        },
        {
            id: 3,
            name: "Login",
            path: '/login',
            icon: "fa-solid fa-right-to-bracket"
        }
    ]
    const navbarMenu = user ? (user.role === "seller" ? sellerMenu : (user.role === "admin" ? adminMenu : userMenu)) : navMenu

    return (
        <nav className="bg-gradient-to-r from-amber-50 to-orange-50 border-b-2 border-amber-200 fixed w-full z-10 shadow-lg backdrop-blur-sm bg-white/90">
            <div className=" flex flex-wrap items-center justify-between mx-auto p-4">
                <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse group">
                    <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-2 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                    </div>
                    <span className="self-center text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">eCommerce</span>
                </Link>
                <div className="flex md:order-2">
                    <button type="button" data-collapse-toggle="navbar-search" aria-controls="navbar-search" aria-expanded="false" className="md:hidden text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5 me-1">
                        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                        </svg>
                        <span className="sr-only">Search</span>
                    </button>
                    <div className="relative hidden md:block">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                            </svg>
                            <span className="sr-only">Search icon</span>
                        </div>
                        <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/?q=${encodeURIComponent(searchTerm)}`); }} type="text" id="search-navbar" className="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search..." />
                    </div>
                    <button data-collapse-toggle="navbar-search" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-search" aria-expanded="false">
                        <span className="sr-only">Open main menu</span>
                        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h15M1 7h15M1 13h15" />
                        </svg>
                    </button>
                </div>
                <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-search">
                    <div className="relative mt-3 md:hidden">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                            </svg>
                        </div>
                        <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/?q=${encodeURIComponent(searchTerm)}`); }} type="text" id="search-navbar" className="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search..." />
                    </div>
                    <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-amber-100 rounded-lg bg-white/80 md:space-x-6 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent">
                        {
                            navbarMenu.map((element) =>
                            (<Link key={element.id} to={element.path} className='flex items-center cursor-pointer gap-2 py-2 px-4 text-gray-700 rounded-lg hover:bg-amber-100 md:hover:bg-transparent md:hover:text-amber-600 md:p-0 font-semibold transition-all relative group'>
                                <i className={element.icon} />
                                <p>{element.name}</p>
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-500 group-hover:w-full transition-all duration-300"></span>
                                {
                                    (element.name === "Notifications" && user.notification.length > 0) &&
                                    (
                                        <span className="inline-flex items-center justify-center w-5 h-5 ms-2 text-xs font-bold text-white bg-gradient-to-r from-red-500 to-orange-500 rounded-full shadow-lg animate-pulse">{user && user.notification.length}</span>
                                    )
                                }
                                {
                                    (element.name === "Cart") &&
                                    (
                                        cartCount > 0 && <span className="inline-flex items-center justify-center w-5 h-5 ms-2 text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-orange-500 rounded-full shadow-lg">{cartCount}</span>
                                    )
                                }
                            </Link>)
                            )
                        }
                        {user && (
                            <li className='flex items-center gap-2 py-2 px-4 text-gray-700 rounded-lg bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-200'>
                                <i className="fa-solid fa-user text-amber-600" />
                                <p className="font-semibold">{user.name}</p>
                            </li>
                        )}
                        {user &&
                            (<li onClick={handleLogout} className='flex items-center cursor-pointer gap-2 py-2 px-4 text-gray-700 rounded-lg hover:bg-red-100 md:hover:bg-transparent md:hover:text-red-600 md:p-0 font-semibold transition-all'>
                                <i className="fa-solid fa-arrow-right-from-bracket"></i>
                                <p>Logout</p>
                            </li>)
                        }
                    </ul>
                </div>
            </div>
        </nav>

    )
}

export default Navbar