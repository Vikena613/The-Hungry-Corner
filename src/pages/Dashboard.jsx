import { useLocalStorage } from '@uidotdev/usehooks'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

function Dashboard() {
  const [user, setUser] = useLocalStorage('user', null)
  const [orders, setOrders] = useLocalStorage('orders', [])
  const [userOrders, setUserOrders] = useState()

  useEffect(() => {
    setUserOrders(orders.filter(order => order.email == user.email))
  }, [])

  return (
    <div className='max-w-[1100px] mx-auto my-12'>
      <div className='flex justify-between items-center bg-[#072020] p-3'>
        <h1 className=' text-white text-3xl'>Dashboard</h1>
        <div className=' text-white'>
          <p>{user.fullname}</p>
          <small>{user.email}</small>
        </div>
      </div>
      <div className='mt-12'>
        {
          userOrders?.length > 0 ? <table className='table w-full'>
            <thead>
              <tr>
                <th className='text-left border border-gray-300 px-5 py-2'>Fullname</th>
                <th className='text-left border border-gray-300 px-5 py-2'>Email</th>
                <th className='text-left border border-gray-300 px-5 py-2'>Phone</th>
                <th className='text-left border border-gray-300 px-5 py-2'>Address</th>
                <th className='text-left border border-gray-300 px-5 py-2'>Items</th>
              </tr>
            </thead>
            <tbody>
              {
                userOrders?.map((order, index) => <tr key={index}> 
                  <td className='border border-gray-300 px-5 py-2'>{order.fullname}</td>
                  <td className='border border-gray-300 px-5 py-2'>{order.email}</td>
                  <td className='border border-gray-300 px-5 py-2'>{order.phone}</td>
                  <td className='border border-gray-300 px-5 py-2'>{order.address}</td>
                  <td className='border border-gray-300 px-5 py-2'>
                    {
                      order?.items?.length > 0 && order.items.map(item => (Object.keys(item).length >0) && <p key={item.idMeal}>{item.strMeal}</p>)
                    }
                    </td>
                </tr>)
              }
            </tbody>
            </table > : <p>0 orders</p>
        }
      </div>
    </div>
  )
}

export default Dashboard