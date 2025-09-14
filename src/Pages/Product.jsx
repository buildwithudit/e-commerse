import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom'
import { assets } from '../assets/assets';
import ReletedProducts from './ReletedProducts';
import { addToCart, selectCartCount } from '../Redux/Slice';

const Product = () => {
    const cartItems = useSelector(state => state.shop.cartItems)
    const dispatch = useDispatch();
    const { productId } = useParams();
    const currency = useSelector(state => state.shop.currency)
    const products = useSelector(state => state.shop.products)
    const [productData, setProductData] = useState([]);
    const [image, setImage] = useState();
    const [size, setSize] = useState(false)
    const fetchProductData = () => {
        products.find((item) => {
            if (item._id === productId) {
                setImage(item.image[0])
                setProductData(item)
            }
        })
    }
    useEffect(() => {
        fetchProductData();
    }, [products, productId])
    useEffect(() => {
        console.log(cartItems)
    }, [cartItems])
    return (
        <>
            <div className="container mx-auto px-10 md:px-20">
                <div className='flex gap-5'>
                    <div className="flex flex-col gap-4">
                        {productData?.image?.map((item, index) => (
                            <img onClick={() => setImage(item)} className="cursor-pointer transition-all ease-in-out w-25 h-25 object-contain" src={item} key={index} alt="" />
                        ))}
                    </div>
                    <img className='h-auto w-auto object-contain' src={image} alt="" />
                    <div className='flex-1'>
                        <h1 className='text-3xl font-medium leading-relaxed'>{productData?.name}</h1>
                        <div className='flex items-center [&>img]:w-4 [&>img]:h-4 mb-4'>
                            <img src={assets.star_icon} alt="" />
                            <img src={assets.star_icon} alt="" />
                            <img src={assets.star_icon} alt="" />
                            <img src={assets.star_icon} alt="" />
                            <img src={assets.star_dull_icon} alt="" />
                            <p className="pl-4">(122)</p>
                        </div>
                        <div className='flex flex-col gap-4'>
                            <p className='text-3xl font-semibold'>{currency}{productData?.price}</p>
                            <p className='text-gray-600'>{productData?.description}</p>
                            <div className='flex items-center gap-2 mb-2'>
                                {
                                    productData?.sizes?.map((item, index) => {
                                        return (
                                            <button onClick={() => setSize(item)} key={index} className={`border bg-gray-100 px-4 py-2 cursor-pointer border-gray-200 ${item === size ? "border border-orange-300" : ""}`}>{item}</button>
                                        )
                                    })
                                }
                            </div>
                            <button onClick={() => dispatch(addToCart(productData._id, size))} className='bg-black border-transparent transition-all ease-in-out hover:border hover:border-gray-200 hover:text-black hover:bg-transparent py-3 text-white cursor-pointer'>Add to cart</button>
                            <ul className='flex flex-col gap-1 mt-2 [&>li]:text-gray-700'>
                                <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi, ex?</li>
                                <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi, ex?</li>
                                <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi, ex?</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <ReletedProducts category={productData?.category} subCategory={productData?.subCategory} />
            </div >
        </>
    )
}

export default Product
