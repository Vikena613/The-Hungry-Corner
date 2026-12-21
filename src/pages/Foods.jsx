import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import FoodCard from '../components/FoodCard'
import { getNameParam, urlHasNameParam } from '../helpers/url'

function Foods() {
  const [foods, setFoods] = useState()
  const [search, setSearch] = useState('')
  const [categories, setCategories] = useState()
  const [category, setCategory] = useState('')

  // Fetch initial foods and categories
  useEffect(() => {
    // Foods by URL param
    if (urlHasNameParam()) {
      axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${getNameParam()}`)
        .then(response => setFoods(response.data.meals))
        .catch(error => console.log(error))
    } else {
      axios.get('https://www.themealdb.com/api/json/v1/1/search.php?f=s')
        .then(response => setFoods(response.data.meals))
        .catch(error => console.log(error))
    }

    // Fetch categories
    axios.get('https://www.themealdb.com/api/json/v1/1/categories.php')
      .then(response => setCategories(response.data.categories))
      .catch(error => console.log(error))

  }, [])

  // Fetch foods by selected category
  useEffect(() => {
    if (category) {
      axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
        .then(response => setFoods(response.data.meals))
        .catch(error => console.log(error))
    }
  }, [category])

  // Search foods by title
  const handleSearch = event => {
    if (event.key === 'Enter') {
      if (search.trim() === '') return
      axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
        .then(response => setFoods(response.data.meals))
        .catch(error => console.log(error))
    }
  }

  // Clear search
  const handleClear = () => {
    setSearch('')
    setCategory('')
    axios.get('https://www.themealdb.com/api/json/v1/1/search.php?f=s')
      .then(response => setFoods(response.data.meals))
      .catch(error => console.log(error))
  }

  return (
    <>
      <div className='bg-[#092929] py-5'>
        <div className="max-w-[1100px] mx-auto flex items-center justify-between ">
          <div className='flex gap-4 items-center w-full sm:w-auto'>
            <input type="search" className='bg-white py-2 px-6 rounded-md w-full sm:w-auto' value={search} onKeyUp={handleSearch} onChange={event => setSearch(event.target.value)} placeholder='Search by title...'/>
            <button className='text-white' onClick={handleClear}> <i className="fa-solid fa-circle-xmark"></i> Clear </button>
          </div>
          <select className='bg-white py-2 px-6 rounded-md' value={category} onChange={event => setCategory(event.target.value)}>
            <option value="">Filter by category</option>
            {
              categories && categories.map(cat => ( <option key={cat.idCategory} value={cat.strCategory}> {cat.strCategory}
                </option>
              ))
            }
          </select>
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto my-12 grid grid-cols-4 gap-6">
        {
          foods && foods.map(food => <FoodCard key={food.idMeal} {...food} />)
        }
      </div>
    </>
  )
}

export default Foods
