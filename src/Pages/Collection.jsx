import React, { useEffect, useState } from 'react'
import Title from '../Component/Navbar/Title'
import ProdcutItem from '../Component/Navbar/ProdcutItem'   // if typo, rename to ProductItem
import { useSelector } from 'react-redux'
import { IoIosArrowDropright } from "react-icons/io";
import ReletedProducts from './ReletedProducts';
const Collection = () => {
    const products = useSelector(state => state.shop.products);
    const search = useSelector(state => state.shop.search)
    const showSearch = useSelector(state => state.shop.showSearch)
    const [rotate, setRotate] = useState(true);
    const [filterProduct, setFilterProduct] = useState([]);
    const [category, setCategory] = useState([]);
    const [subCategory, setSubCategory] = useState([]);
    const [sortType, setSortType] = useState("relevant")
    const toggleCategory = (e) => {
        if (category.includes(e.target.value)) {
            setCategory((prev) => prev.filter(item => item !== e.target.value))
        }
        else {
            setCategory((prev) => [...prev, e.target.value])
        }
    }
    const toggleSubCategory = (e) => {
        if (subCategory.includes(e.target.value)) {
            setSubCategory((prev) => prev.filter(item => item !== e.target.value))
        }
        else {
            setSubCategory((prev) => [...prev, e.target.value])
        }
    }
    const applyFilter = () => {
        let productCopy = products.slice();
        if (category.length > 0) {
            productCopy = productCopy.filter((item => category.includes(item.category)))
        }
        if (search && showSearch) {
            productCopy = productCopy.filter((item => item.name.toLowerCase().includes(search.toLowerCase())))
        }
        if (subCategory.length > 0) {
            productCopy = productCopy.filter((item => subCategory.includes(item.subCategory)))
        }
        setFilterProduct(productCopy.slice(0, 10))
    }

    const sortItem = () => {
        const sortCopy = filterProduct.slice();
        switch (sortType) {
            case "low-to-high":
                setFilterProduct(sortCopy.sort((a, b) => (a.price - b.price)));
                break;

            case "high-to-low":
                setFilterProduct(sortCopy.sort((a, b) => (b.price - a.price)))
                break;

            default:
                applyFilter()
                break;
        }
    }
    useEffect(() => {
        sortItem();
    }, [sortType])
    useEffect(() => {
        setFilterProduct(products.slice(0, 10))
    }, [])

    useEffect(() => {
        applyFilter()
    }, [category, subCategory, search, showSearch])
    return (
        <>
            <div className='container mx-auto px-20'>
                <div className='flex items-center gap-2 mb-4'>
                    <h2 className='font-semiboldx text-2xl'>Filter</h2>
                    <IoIosArrowDropright onClick={() => setRotate(!rotate)} className={`text-2xl text-gray-400 transition-all ease-in-out cursor-pointer ${rotate ? "rotate-90" : ""}`} />
                </div>
                <div className={`flex gap-10 ${rotate ? "" : "hidden"}`}>
                    {/* Sidebar */}
                    <div className='me-auto'>
                        <div className='border mb-4 min-w-60 p-3 border-gray-300'>
                            <h5 className='text-gray-800 text-lg font-semibold pb-1'>CATEGORY</h5>
                            <div className='flex items-center mb-1.5 gap-1'>
                                <input onChange={toggleCategory} value="Men" id="Men" type="checkbox" />
                                <label htmlFor="men">Men</label>
                            </div>
                            <div className='flex items-center mb-1.5 gap-1'>
                                <input onChange={toggleCategory} value="Women" id="Women" type="checkbox" />
                                <label htmlFor="women">Women</label>
                            </div>
                            <div className='flex items-center mb-1.5 gap-1'>
                                <input onChange={toggleCategory} value="Kids" id="kids" type="checkbox" />
                                <label htmlFor="kids">Kids</label>
                            </div>
                        </div>

                        <div className='border min-w-60 p-3 border-gray-300'>
                            <h5 className='text-gray-800 text-lg font-semibold pb-1'>TYPE</h5>
                            <div className='flex items-center mb-1.5 gap-1'>
                                <input onChange={toggleSubCategory} value="Topwear" id="topwear" type="checkbox" />
                                <label htmlFor="topwear">Topwear</label>
                            </div>
                            <div className='flex items-center mb-1.5 gap-1'>
                                <input onChange={toggleSubCategory} value="Bottomwear" id="bottomwear" type="checkbox" />
                                <label htmlFor="bottomwear">Bottomwear</label>
                            </div>
                            <div className='flex items-center mb-1.5 gap-1'>
                                <input onChange={toggleSubCategory} value="Winterwear" id="winterwear" type="checkbox" />
                                <label htmlFor="winterwear">Winterwear</label>
                            </div>
                        </div>
                    </div>

                    {/* Products */}
                    <div>
                        <div className='flex items-center  justify-between'>
                            <Title className="justify-start w-100 text-start mb-0 pb-0" text1="ALL" text2="COLLECTION" />
                            <select onChange={(e) => setSortType(e.target.value)} className='border ms-auto border-gray-400 rounded-md px-4 py-2' name="" id="">
                                <option value="relevent">Relevent</option>
                                <option value="low-to-high">low to high</option>
                                <option value="high-to-low">high to low</option>
                            </select>
                        </div>
                        <div className='grid grid-cols-2 gap-4 mb-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>



                        </div>
                        <div>
                            <div className='grid grid-cols-2 gap-4 mb-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
                                {
                                    filterProduct.map((item, index) => {
                                        return (
                                            <ProdcutItem key={index} id={item._id} price={item.price} name={item.name} image={item.image} />
                                        )
                                    })
                                }
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </>
    )
}

export default Collection
