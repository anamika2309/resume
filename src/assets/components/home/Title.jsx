import React from 'react'
const Title = ({title, description}) => {
    return (
        <div className='text-center mt-6 text-slate-700'>
            <h2 className='text-3xl sm:text-4xl font-medium'>{title}</h2>
           <p className="text-gray-600 mt-2 max-w-lg mx-auto text-sm leading-6">
        {description}
      </p>
        </div>
    )
}
export default Title