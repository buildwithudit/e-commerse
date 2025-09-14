import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const ProdcutItem = ({ id, name, price, image }) => {
    const currency = useSelector(state => state.shop.currency)
    return (
        <>
            <Link className='cursor-pointer text-gray-700' to={`/product/${id}`}>
                <div className='overflow-hidden mb-3'>
                    <img className='hover:scale-110 transition ease-in-out' src={image[0]} alt={name} />
                </div>
                <p className='text-sm'>{name.slice(0, 26)}...</p>
                <p className='text-sm font-medium'>{currency} {price}</p>
            </Link>
        </>
    );
};
export default ProdcutItem