import { useLocalStorage } from '@uidotdev/usehooks'
import React from 'react'
import { useNavigate } from 'react-router-dom'

function Cart() {
  const [cart, setCart] = useLocalStorage('cart',[])
  const [user, setUser] = useLocalStorage("user", null)
  const [orders, setOrders] = useLocalStorage("orders", [])

  const navigate = useNavigate()

  const handleDecQty = event => {
    const id = event.target.getAttribute('item-id')

    setCart([...cart.map(item => {
      if (item.idMeal == id) {
        if (item.qty <=1) {
          return {}
        } else {
          return {...item, qty: item.qty - 1}
        }
      } else {
        return item
      }
    })])
  }

  const handleIncQty = event => {
    const id = event.target.getAttribute('item-id')
    setCart([...cart.map(item => (item.idMeal == id) ? {...item, qty: item.qty +1} : item)])
  }

  const handleCheckout = event => {
    event.preventDefault()

    const data = event.target.elements

    const order = {
      email: user?.email,
      fullname: data.fullname.value,
      phone: data.phone.value,
      address:data.address.value,
      items: cart
    }

    if(orders?.length > 0) {
      setOrders([...orders, order])
    } else {
      setOrders([order])
    }

    setCart([])

    alert('Order was completed! We will redirect you to the dashboard!')

    navigate('/dashboard')
  }

  return (
    <div className='max-w-[1100px] mx-auto my-10'>
      {
        cart?.length > 0 ? <table className='table w-full'>
          <thead>
            <tr>
              <th className='border border-gray-300 py-2'>#</th>
              <th className='border border-gray-300 py-2'>Title</th>
              <th className='border border-gray-300 py-2'>Qty</th>
              <th className='border border-gray-300 py-2'>Price</th>
              <th className='border border-gray-300 py-2'>Total</th>
            </tr>
          </thead>
          <tbody>
            {
              cart.map(item => Object.keys(item).length > 0 ? <tr key={item.idMeal}>
                <td className='border border-gray-300 px-5 py-2'>{item.idMeal}</td>
                <td className='border border-gray-300 px-5 py-2'>{item.strMeal}</td>
                <td className='border border-gray-300 px-5 py-2 text-center flex items-center justify-center gap-3'>
                  <button item-id={item.idMeal} onClick={handleDecQty} className='px-2 py-1 bg-gray-500 text-white rounded-md hover:bg-gray-700 hover:cursor-pointer'>-</button>
                  <span>{item.qty}</span>
                  <button item-id={item.idMeal} onClick={handleIncQty} className='px-2 py-1 bg-gray-500 text-white rounded-md hover:bg-gray-700 hover:cursor-pointer'>+</button>
                  </td>
                <td className='border border-gray-300 px-5 py-2 text-center'>{(item.idMeal / 1000).toFixed(2)}</td>
                <td className='border border-gray-300 px-5 py-2 text-center'>{((item.idMeal / 1000) * item.qty).toFixed(2)}</td>
              </tr> : <tr className='hidden' key={Math.floor(Math.random() * 100)}></tr>)
            }
          </tbody>
        </table> : <p>Cart is empty!</p>
      }
      {
        (cart?.length && user !==null) > 0 && <>
        <h2 className='mt-12 mb-6 text-2xl'>Checkout</h2>
        <form className='w-[500px] flex flex-col gap-4' onSubmit={handleCheckout}>
          <div className='flex justify-between items-center gap-4'>
            <input type="text" name="fullname" className="w-full border border-gray-400 text-gray-800 px-4 py-2" placeholder='Fullname'/>
            <input type="tel" name="phone" className="w-full border border-gray-400 text-gray-800 px-4 py-2" placeholder='Phone number'/>
          </div>
          <textarea name="address" className="border border-gray-400 text-gray-800 px-4 py-2" placeholder='Delivery address'></textarea>
          <button type="submit" className='w-[160px] bg-gray-700 text-gray-50 py-2 transition-all duration-300 ease-in-out hover:bg-gray-900 curson-pointer'>Checkout</button>
        </form>
        </>
      }
    </div>
  )
}

export default Cart