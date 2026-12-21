import React, {useEffect, useState} from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { getYouTubeVideoId } from '../helpers/url'
import { useLocalStorage } from '@uidotdev/usehooks'

function Food() {
  const [cart, setCart] = useLocalStorage('cart',[] )
  const [food, setFood] = useState()
  const [qty, setQty] = useState(1)
  const { id } = useParams()

  useEffect(() => {
    axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(response => setFood(response.data.meals[0]))
    .catch(error => console.log(error))
  }, [id])

  const handleAddToCart = event => {
    event.preventDefault()

    if(cart.length > 0) {
      if(cart.filter(item => item.idMeal == id).length > 0) {
        setCart([...cart.map(item => {
          if (item.idMeal == id) {
            return {...item, qty: item.qty + qty}
          } else {
            return item
          }
        })])
      } else {
        setCart([...cart, {...food, qty: qty}])
      }
    }
    else {
      setCart([{...food, qty:qty}])
    }

    alert(`${food.strMeal} was added to cart`)
  }

  return (
    <>
    {
      food && 
      <div className='max-w-[1200px] mx-auto my-12'>
        <div className=' grid grid-cols-2 gap-10 id=food'>
          <div>
            { getYouTubeVideoId(food.strYoutube)==false && <img src={food.strMealThumb} alt={food.strMeal} className='object-cover' />}
            {
              getYouTubeVideoId(food.strYoutube) && <iframe src={`https://www.youtube.com/embed/${getYouTubeVideoId(food.strYoutube)}`} title="Youtube video player" width="100%" height="550px" frameBorder="0" ></iframe>
            }
          </div>
          <div className="space-y-6">
            <p className="text-gray-700 font-semibold text-4xl">{food.strMeal}</p>
            <div className='flex items-center gap-4'>
              {food.strCategory && <span><i className='fa-solid fa-list text-gray-300'></i> {food.strCategory} </span>}
              {food.strArea && <span><i className='fa-solid fa-location-pin text-gray-300'></i> {food.strArea} </span>}
              {food.strTags && <span><i className='fa-solid fa-tags text-gray-300'></i> {food.strTags ? food.strTags.split(',').length : 0}</span>}
            </div>
            <p>{food.strInstructions}</p>
            <form className="flex gap-4 items-center" onSubmit={handleAddToCart} >
              <input type="number" name="qty" min="1" max="100" value={qty} onChange={event => setQty(parseInt(event.target.value))} className='border border-gray-400 text-gray-800 px-4 py-2' />
                <button type='submit' className='bg-gray-700 text-gray-50 px-4 py-2 transition-all duration-300 ease-in-out hover:bg-gray-900 cursor-pointer'>Add to cart</button>
            </form>
          </div>
        </div>
      </div>
    }
    </>
  )
}

export default Food