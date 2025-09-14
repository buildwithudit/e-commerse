import React from 'react'
import Hero from '../Component/Navbar/Hero'
import LatestCollection from '../Component/Navbar/LatestCollection'
import BestSeller from '../Component/Navbar/BestSeller'
const Home = () => {
    return (
        <>
            <div className='container mx-auto px-20'>
                <Hero />
                <LatestCollection />
                <BestSeller />
            </div>
        </>
    )
}
export default Home
