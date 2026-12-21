import React from 'react'
import { Link } from 'react-router-dom'

function FoodCard({ idMeal, strMeal, strCategory, strArea, strMealThumb, strTags }) {
  return (
    <Link to={`/food/${idMeal}`} className="p-4 rounded-xl border border-gray-300 text-gray-700 font-semibold flex flex-col justify-between h-[350px] w-[270px] shadow-sm ">
      <img src={strMealThumb} alt={strMeal} className="rounded-xl w-full h-[220px] object-cover"/>
      <div className="flex flex-col justify-between flex-grow mt-3">
        <p className="text-[#0c5f5f] font-semibold text-xl line-clamp-2 h-[52px]">{strMeal}</p>
        <div className="flex items-center justify-between text-sm mt-3">
          {strCategory && <span><i className="fa-solid fa-list text-gray-300 mr-1"></i>{strCategory}</span>}
          {strArea && <span><i className="fa-solid fa-location-pin text-gray-300 mr-1"></i>{strArea}</span>}
          {strTags && <span><i className="fa-solid fa-tag text-gray-300 mr-1"></i>{strTags ? strTags.split(',').length : 0}</span>}
        </div>
      </div>
    </Link>
  )
}

export default FoodCard
