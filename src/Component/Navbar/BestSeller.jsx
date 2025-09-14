import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import Title from './Title';
import ProdcutItem from './ProdcutItem';

const BestSeller = () => {
    const products = useSelector(state => state.shop.products);
    const [bestProduct, setBestProduct] = useState([])
    useEffect(() => {
        const updateProdcut = products.filter((item) => item.bestseller)
        setBestProduct(updateProdcut.slice(0, 5))
    }, [])
    return (
        <>
            <Title text1={"BEST"} text2={"PRODUCT"} />
            <div className='grid grid-cols-2 gap-4 mb-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
                {bestProduct.map((item, index) => {
                    return (  // Add the return here
                        <ProdcutItem
                            key={index}
                            id={item._id}
                            name={item.name}
                            image={item.image}
                        />
                    );
                })}

            </div>
        </>
    )
}

export default BestSeller
