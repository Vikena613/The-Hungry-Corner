import React, { useEffect, useState } from 'react'
import { matchPasswords } from '../helpers/validators'
import { isEmail } from '../helpers/validators'
import { useLocalStorage } from '@uidotdev/usehooks'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [users, setUsers] = useLocalStorage("users", [])
  const [user, setUser] = useLocalStorage("user", null)
  const navigate = useNavigate()

  const[email, setEmail] = useState('')
  const[password, setPassword] = useState('')

  useEffect(() => {
    if (user != null) {
      navigate('/dashboard')
    }
  }, [])

  const handleEmail = event => {
    setEmail(event.target.value)

    if (!isEmail(email)) {
      event.target.style.borderColor ="red"
    } else {
      event.target.style.borderColor ="green"
    }
  }

  const handleLogin = event => {
    event.preventDefault() 

    const user_exists = users?.filter(user => user.email == email && user.password == password)

    if (user_exists.length > 0) {
      setUser({ fullname: user_exists[0].fullname, email})
      navigate('/dashboard')
    } else {
      alert('Invalid credentials!')
    }
  }

  return (
    <div className='max-w-[1100px] mx-auto my-12'>
      <h2 className='mt-12 mb-6 text-2xl'>Login</h2>
        <form className='w-[500px] flex flex-col gap-4' onSubmit={handleLogin}>
            <input type="email" onChange={handleEmail} value={email} name="email" className="w-full border border-gray-400 text-gray-800 px-4 py-2" placeholder='Email '/>
            <input type="password" onChange={event => setPassword(event.target.value)}  value={password} name="password" className="w-full border border-gray-400 text-gray-800 px-4 py-2" placeholder='Password'/>
          <button type="submit" className='w-[160px] bg-gray-700 text-gray-50 py-2 transition-all duration-300 ease-in-out hover:bg-gray-900 curson-pointer'>Submit</button>
        </form>
    </div>
  )
}

export default Login