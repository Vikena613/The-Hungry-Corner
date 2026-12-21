import React, { useEffect, useState } from 'react'
import { matchPasswords } from '../helpers/validators'
import { isEmail } from '../helpers/validators'
import { useLocalStorage } from '@uidotdev/usehooks'
import { useNavigate } from 'react-router-dom'

function Register() {
  const [users, setUsers] = useLocalStorage("users", [])
  const [user, setUser] = useLocalStorage("user", null)
  
  const navigate = useNavigate()

  const[fullname, setFullname] = useState('')
  const[email, setEmail] = useState('')
  const[password, setPassword] = useState('')
  const[repeatPassword, setRepeatPassword] = useState('')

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

  const handleRegister = event => {
    event.preventDefault() 

    if(!matchPasswords(password, repeatPassword)) {
      alert('Passwords does not match!')
      return;
    }

    if (users.length > 0) {
      if (users.filter(user => user.email == email).length > 0) {
        alert(`User with ${email} already exists! Please try different email addres.`)
      } else {
        setUsers([...users, {fullname, email, password}])
      }
    } else {
      setUsers([{fullname, email, password}])
    }

    alert(`User ${fullname} was registered successfully.`)
    navigate('/login')
  }

  return (
    <div className='max-w-[1100px] mx-auto my-12'>
      <h2 className='mt-12 mb-6 text-2xl'>Register</h2>
        <form className='w-[500px] flex flex-col gap-4' onSubmit={handleRegister}>
            <input type="text" onChange={event => setFullname(event.target.value)}  value={fullname} name="fullname" className="w-full border border-gray-400 text-gray-800 px-4 py-2" placeholder='Fullname'/>
            <input type="email" onChange={handleEmail} value={email} name="email" className="w-full border border-gray-400 text-gray-800 px-4 py-2" placeholder='Email '/>
            <div className='flex justify-between items-center gap-4'>
              <input type="password" onChange={event => setPassword(event.target.value)}  value={password} name="password" className="w-full border border-gray-400 text-gray-800 px-4 py-2" placeholder='Password'/>
              <input type="password" onChange={event => setRepeatPassword(event.target.value)} value={repeatPassword} name="repeatPassword" className="w-full border border-gray-400 text-gray-800 px-4 py-2" placeholder='Repeat Password'/>
            </div>
          <button type="submit" className='w-[160px] bg-gray-700 text-gray-50 py-2 transition-all duration-300 ease-in-out hover:bg-gray-900 curson-pointer'>Submit</button>
        </form>
    </div>
  )
}

export default Register