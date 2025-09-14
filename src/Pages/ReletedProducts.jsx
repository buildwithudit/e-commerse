import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import ProdcutItem from '../Component/Navbar/ProdcutItem';
import Title from '../Component/Navbar/Title';

const ReletedProducts = ({ category, subCategory }) => {
    const products = useSelector(state => state.shop.products);
    const [reletedProduct, setReletedProduct] = useState([]);
    useEffect(() => {
        let prodcutCopy = products.slice();
        prodcutCopy = prodcutCopy.filter((item) => category === item.category)
        prodcutCopy = prodcutCopy.filter((item) => subCategory === item.subCategory);
        setReletedProduct(prodcutCopy.slice(0, 5))
    }, [products, category, subCategory])
    return (
        <>
            <div className='mt-15'>
                <Title text1={"RELETED"} text2={"PRODUCT"} />
                <div className='grid grid-cols-2 gap-4 mb-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
                    {
                        reletedProduct?.map((item, index) => {
                            return (
                                <ProdcutItem key={index} id={item._id} price={item.price} name={item.name} image={item.image} />
                            )
                        })
                    }
                </div></div></>
    )
}

export default ReletedProducts
