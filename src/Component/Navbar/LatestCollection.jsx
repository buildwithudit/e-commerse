import { useEffect, useState } from 'react';
import Title from './Title';
import { useSelector } from 'react-redux';
import ProdcutItem from './ProdcutItem';

const LatestCollection = () => {
    const products = useSelector(state => state.shop.products);
    const [latestProduct, setLatestProduct] = useState([]);

    useEffect(() => {
        setLatestProduct(products.slice(0, 10));
    }, []);

    return (
        <>
            <Title text1={"LATEST"} text2={"COLLECTION"} />
            <div className='grid grid-cols-2 gap-4 mb-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
                {
                    latestProduct.map((item, index) => (
                        <ProdcutItem
                            key={index}
                            id={item._id}
                            name={item.name}
                            price={item.price}
                            image={item.image}
                        />
                    ))
                }
            </div>
        </>
    );
};

export default LatestCollection;
