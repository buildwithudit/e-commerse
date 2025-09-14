import React from 'react'
import { assets } from '../../assets/assets'
const Hero = () => {
    return (
        <>
            <div className='container mx-auto mb-10'>
                <div className='flex items-center border border-gray-300 justify-between'>
                    <div className='w-1/2 sm:px-14 flex flex-col gap-2'>
                        <div className='flex items-center gap-2'>
                            <span className='w-16 bg-gray-300 h-[2px]'></span>
                            <p className='text-[#414141] text-lg font-medium'>OUR BESTSELLERS</p>
                        </div>
                        <h2 className='text-4xl font-bold prata-font text-[#414141] leading-relaxed'>LATEST ARRIVALS</h2>
                        <div className='flex items-center gap-2'>
                            <p className='text-[#414141]  text-lg font-medium'>SHOP NOW</p>
                            <span className='w-16 bg-gray-300 h-[2px]'></span>
                        </div>
                    </div>
                    <div className='w-1/2'>
                        <img src={assets.hero_img} alt="Hero" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Hero
