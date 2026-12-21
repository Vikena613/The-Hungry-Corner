import React, { useEffect, useState } from 'react'
import Slider from '../components/Slider'
import axios from 'axios'
import CategoryCard from '../components/CategoryCard'

function Home() {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    axios.get('https://www.themealdb.com/api/json/v1/1/categories.php')
      .then(response => setCategories(response.data.categories))
      .catch(error => console.log(error))
  }, [])

  return (
    <>
      <Slider position="left" />

      <section className="relative py-16 bg-[#100e0e]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#edf4f4] mb-3"> Discover by Category</h2>
            <p className="text-white text-md md:text-lg max-w-[600px] mx-auto">
              Explore dishes from different categories and find your next favorite meal.
            </p>
          </div>

          <div className="grid gap-6 grid-cols-5">
            {
              categories && categories.map(category => <CategoryCard key={category.idCategory} {...category} />)
            } 
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

