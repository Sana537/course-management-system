import axios from 'axios'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { UserProvider } from '../context/UserContext'

const Login = () => {

  let {login}=useContext(UserProvider)

  let navigate=useNavigate()

  let [formData, setFormData]=useState({
    email:"",
    password:"",
    role:""
  })

  let {email,password,role}=formData

  let handleChange=(e)=>{
    let name=e.target.name
    let value=e.target.value
    setFormData({...formData,[name]:value})
  }

  let handleSubmit= async (e)=>{
    e.preventDefault()
    // console.log("Email:", JSON.stringify(email))
    // console.log("Password:", JSON.stringify(password))
    // console.log("Role:", JSON.stringify(role))

    let res=await axios.get(`${import.meta.env.VITE_API_URL}/users?email=${email}&password=${password}&role=${role}`)

    console.log(res.data)

    

    if (res.status===200 && res.data.length>0){
      login(res.data[0])
      toast.success('Logged in successfully')
      navigate("/")
    }
    else{
      toast.error('Login failed')
    }
  }


  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
    <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg space-y-6">

      <h2 className="text-3xl font-bold text-center text-gray-800">
        Login
      </h2>

      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email</label>
        <input type="email" name='email' value={email} onChange={handleChange}
          placeholder='Enter your email'
          className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" required
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Password</label>
        <input type="password" name='password' value={password} onChange={handleChange}
          placeholder='Enter your password'
          className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" required
        />
      </div>

      <div className="space-y-3">
        <label htmlFor="role" className="block text-sm font-semibold text-gray-700">Role</label>

        <div className="flex gap-8">
          <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
            <input type="radio" name="role" value="user" checked={role==="user"} onChange={handleChange}
              className="w-4 h-4 accent-blue-600"
              required/>
            User
          </label>

          <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
            <input type="radio" name='role' value="admin" checked={role==="admin"} onChange={handleChange}
              className="w-4 h-4 accent-blue-600"
              required/>
            Admin
          </label>
        </div>
      </div>

      <div>
        <button type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 active:scale-95 transition duration-200">
          Login
        </button>
      </div>

      <p className="text-center text-sm text-gray-600">
        Don't have an account yet?
        <Link to="/signup" className="text-blue-600 font-semibold hover:underline ml-1">Sign Up</Link>
      </p>

    </form>
  </div>
  )
}

export default Login
