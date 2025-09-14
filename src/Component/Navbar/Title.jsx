import React from 'react'

const Title = ({ text1, text2 }) => {
    return (
        <>
            <div className='text-4xl font-medium text-center mb-8 justify-center  flex items-center gap-2'>
                <span className='text-gray-400'>{text1}</span>
                <p className='text-gray-600'>{text2}</p>
                <span className='w-16 bg-gray-700 h-[2px]'></span>
            </div>
        </>
    )
}
export default Title
