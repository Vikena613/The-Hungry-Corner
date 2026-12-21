import React from 'react'
import { Link } from 'react-router-dom'

function CategoryCard({idCategory, strCategory, strCategoryDiscription, strCategoryThumb}) {
  return (
    <Link to ={`/foods?name=${strCategory}`} className='p-8 rounded-xl border border-gray-300 text-white font-semibold text-2xl'>
        <img src={strCategoryThumb} alt={strCategory} className='mb-6' />
        <h2 className='text-center'>{strCategory}</h2>
    </Link>
  )
}

export default CategoryCard