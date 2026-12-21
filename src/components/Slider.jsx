import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function Slider() {
const [meal, setMeal] = useState()

useEffect(() => {
    const fetchMeal = () => {
    axios.get('https://www.themealdb.com/api/json/v1/1/random.php')
        .then(response => setMeal(response.data.meals[0]))
        .catch(error => console.log(error))
    }

    fetchMeal()
    const slider = setInterval(fetchMeal, 4000)
    return () => clearInterval(slider)}, [])

    //  Image
    const bgImage = "https://t3.ftcdn.net/jpg/03/18/92/98/360_F_318929874_BjOfHFRXjHyJ3e3mnpg2G9nQtfc2T7DV.jpg"; 

    return (
        <>
        {meal && <section className="relative h-[550px] overflow-hidden flex items-center justify-center">
            
            {/* 🔹 Background image static */}
            <div className="absolute inset-0">
                <img src={bgImage} alt="Food background" className="w-full h-full object-cover brightness-75"/>
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
            </div>

            {/* 🔹 Content box */}
            <div className="relative z-10 max-w-[1100px] mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center text-white">
                {/* Text */}
                <div className="space-y-5 animate-fadeIn">
                <h2 className="text-4xl md:text-5xl font-semibold text-[#fcd7e0] drop-shadow-md">{meal.strMeal}</h2>

                <p className="text-sm uppercase tracking-widest text-gray-300 font-medium">
                    Category: <span className="text-white font-semibold">{meal.strCategory}</span>  
                    <span className="mx-2 text-gray-400">•</span>
                    Area: <span className="text-white font-semibold">{meal.strArea}</span>
                </p>

                <p className="text-lg leading-relaxed text-gray-200 max-w-[600px]">{meal.strInstructions.substring(0, 220)}...</p>

                <Link to={`/food/${meal.idMeal}`} className="inline-block px-8 py-3 bg-[#0c5f5f] text-lg font-semibold rounded-full shadow-lg transition-transform transform hover:scale-110 hover:bg-[#a2005d]"> Read More → </Link>
                </div>

                {/* Image on right for desktop */}
                <div className="hidden md:flex justify-end animate-fadeIn">
                <div className="relative">
                    <img src={meal.strMealThumb} alt={meal.strMeal} className="w-[380px] h-[380px] object-cover rounded-3xl shadow-2xl border-4 border-white/30 hover:scale-105 transition-transform duration-500"/>
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
                </div>
            </div>
        </section>
        }
        </>
    )
    }

    export default Slider
