import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { assets } from '../assets/assets'
import { setSearch, setShowSearch } from '../Redux/Slice'
import { useLocation } from 'react-router-dom'
const Search = () => {
    const dispatch = useDispatch()
    const search = useSelector(state => state.shop.search)
    const showSearch = useSelector(state => state.shop.showSearch)
    const location = useLocation();
    useEffect(() => {
        if (location.pathname === "/collection" && showSearch) {
            dispatch(setShowSearch(true))
        } else {
            dispatch(setShowSearch(false))
        }
    }, [location])
    return showSearch ? (
        <div className='bg-gray-100 py-3 gap-3 mb-5 flex justify-center items-center'>
            <input value={search} onChange={(e) => dispatch(setSearch(e.target.value))} placeholder='Search product...' type="text" className='w-2/4 focus-visible:border-green-500 transition-all ease-in-out rounded-full px-4 py-2 text-black border border-gray-500' />
            <img onClick={() => dispatch(setShowSearch(!showSearch))} className='cursor-pointer w-4' src={assets.cross_icon} alt="" />
        </div>
    ) : null
}

export default Search
