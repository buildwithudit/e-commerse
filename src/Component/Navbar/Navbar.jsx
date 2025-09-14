import React from 'react';
import { assets } from '../../assets/assets';
import { Link, NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartCount, setShowSearch } from '../../Redux/Slice';

const Navbar = () => {
    const dispatch = useDispatch();
    const showSearch = useSelector(state => state.shop.showSearch)
    const cartCount = useSelector(selectCartCount)
    return (
        <>
            <header className="py-4">
                <div className="container mx-auto px-10 md:px-20">
                    <div className="flex items-center justify-between">
                        <Link to='/home'>
                            <img className="cursor-pointer w-36" src={assets.logo} alt="Logo" />
                        </Link>
                        <ul className="flex items-center gap-8">
                            <li>
                                <NavLink
                                    to="/home"
                                    className={({ isActive }) =>
                                        isActive ? 'bg-gray-200 px-4 py-2 rounded-full' : 'px-4 py-2' // Returns bg-gray-100 if active
                                    }
                                >
                                    HOME
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/collection"
                                    className={({ isActive }) =>
                                        isActive ? 'bg-gray-100 px-4 py-2 rounded-full' : 'px-4 py-2' // Handles active state
                                    }
                                >
                                    COLLECTION
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/about"
                                    className={({ isActive }) =>
                                        isActive ? 'bg-gray-100 px-4 py-2 rounded-full' : 'px-4 py-2' // Handles active state
                                    }
                                >
                                    ABOUT
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/contact"
                                    className={({ isActive }) =>
                                        isActive ? 'bg-gray-100 px-4 py-2 rounded-full' : 'px-4 py-2' // Handles active state
                                    }
                                >
                                    CONTACT
                                </NavLink>
                            </li>
                        </ul>
                        <div className="inline-flex items-center gap-8">
                            <img onClick={() => dispatch(setShowSearch(!showSearch))} className="w-5 cursor-pointer" src={assets.search_icon} alt="Search" />
                            <img className="w-5 cursor-pointer" src={assets.profile_icon} alt="Profile" />
                            <div className='relative'>
                                <img className="w-5 cursor-pointer" src={assets.cart_icon} alt="Cart" />
                                <p className='bg-black absolute right-[-4px] content-center top-3 text-center text-white w-5 h-5 text-[12px] rounded-full'>{cartCount}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header >
        </>
    );
};

export default Navbar;
