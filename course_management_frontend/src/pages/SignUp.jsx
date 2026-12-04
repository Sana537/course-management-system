import React, { useState } from 'react'
import {v4 as randomId} from "uuid"
import axios from "axios"
import toast from "react-hot-toast"
import {Link, useNavigate } from 'react-router-dom'

const SignUp = () => {

  let navigate=useNavigate()

  let [formData, setFormData]=useState({
    username:"",
    password:"",
    confirmPassword:"",
    email:"",
    gender:"",
  })

  let {username,password,confirmPassword,email,gender}=formData

  let handleChange=(e)=>{
    let name=e.target.name
    let value=e.target.value
    setFormData({...formData,[name]:value})
  }
  // console.log(formData)

  let handleSubmit=async (e)=>{
    e.preventDefault()

    
    
    if (password!=confirmPassword){
      toast.error('Passwords do not match')
      return 
    }

    let data={...formData,id:randomId(),role:"user"}
    let already=await axios.get(`${import.meta.env.VITE_API_URL}/users?email=${email}`)
    console.log(already)
    if (already.data.length>0){
      toast.error('User exists already')
    }
    else{
      let res=await axios.post(`${import.meta.env.VITE_API_URL}/users`,data)
      if (res.status==201){
        toast.success('User created successfully')
        navigate("/login")
      }
      else{
        toast.error('User cannot be created')
      }
    }

    setFormData({
      username:"",
      password:"",
      confirmPassword:"",
      email:"",
      gender:"",
    })

  }

  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">
    <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg space-y-5">

      <h2 className="text-3xl font-bold text-center text-gray-800">
        Create Account
      </h2>

      <div className="space-y-2">
        <label htmlFor="username" className="block text-sm font-semibold text-gray-700">Username:</label>
        <input type="text" name='username' value={username} onChange={handleChange}
          placeholder='Enter your username'
          className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" required/>
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Password:</label>
        <input type="password" name="password" value={password} onChange={handleChange}
          placeholder='Enter your password'
          className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" required/>
      </div>

      <div className="space-y-2">
        <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700">Confirm your password:</label>
        <input type="password" name="confirmPassword" value={confirmPassword} onChange={handleChange}
          placeholder='Enter password again'
          className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" required/>
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email:</label>
        <input type="email" name='email' value={email} onChange={handleChange}
          placeholder='Enter your email'
          className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" required/>
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-semibold text-gray-700">Gender</label>

        <div className="flex gap-8">
          <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
            <input type="radio" name='gender' value="male" checked={gender==="male"} onChange={handleChange}
              className="w-4 h-4 accent-blue-600"
              required/>
            Male
          </label>

          <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
            <input type="radio" name='gender' value="female" checked={gender==="female"} onChange={handleChange}
              className="w-4 h-4 accent-blue-600"
              required/>
            Female
          </label>
        </div>
      </div>

      <div>
        <button type='submit'
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 active:scale-95 transition duration-200">
          Sign Up
        </button>
      </div>

      <p className="text-center text-sm text-gray-600">
        Already have an account?
        <Link to="/login" className="text-blue-600 font-semibold hover:underline ml-1">Login</Link>
      </p>

    </form>
  </div>
  )
}

export default SignUp

