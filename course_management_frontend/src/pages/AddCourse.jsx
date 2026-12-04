
import axios from 'axios'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import {v4 as randomId} from 'uuid'
import { CourseProvider } from '../context/CourseContext'

const AddCourse = () => {
  let {handleAddCourse}=useContext(CourseProvider)

  let navigate=useNavigate()

  let [cDetails, setCDetails]=useState({
    cName:"",
    cPrice:"",
    cImg:"",
    cTrainer:"",
    cDescription:"",
    cDuration:""
  })

  let {cName,cPrice,cImg,cTrainer,cDescription,cDuration}=cDetails

  let handleChange=(e)=>{
    let name=e.target.name
    let value=e.target.value

    setCDetails({...cDetails,[name]:value})
  }

  let handleSubmit= async (e)=>{
    e.preventDefault()

    let data={...cDetails,id:randomId()}

    let already=await axios.get(`${import.meta.env.VITE_API_URL}/courses?cName=${cName}&cDuration=${cDuration}&cTrainer=${cTrainer}`)
    console.log(already)

    if (already.data.length>0){
      toast.error("Course already exists")
      return
    }

    try{
      let res=await axios.post(`${import.meta.env.VITE_API_URL}/courses`,data)

      if (res.status===201){

        
        toast.success('Course added successfully')

        handleAddCourse(res.data)

        navigate('/')

        setCDetails({
          cName:"",
          cPrice:"",
          cImg:"",
          cTrainer:"",
          cDuration:"",
          cDescription:""
        })
      }
    }
    catch(error){
      console.error(error)
      toast.error("Failed to add course")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start px-4 py-10">

      <div className="w-full max-w-2xl bg-white p-6 sm:p-10 rounded-2xl shadow-lg border border-gray-100">

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center mb-8">
          Add Course
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="space-y-2">
            <label htmlFor="cName" className="block text-sm font-semibold text-gray-700">
              Course Name
            </label>
            <input type="text" name="cName" value={cName} onChange={handleChange} placeholder='Enter the course name' required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="cPrice" className="block text-sm font-semibold text-gray-700">
              Course Price
            </label>
            <input type="number" name="cPrice" value={cPrice} onChange={handleChange} placeholder='Enter the course price' required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="cImg" className="block text-sm font-semibold text-gray-700">
              Course Image URL
            </label>
            <input type="url" name="cImg" value={cImg} onChange={handleChange} placeholder='https://example.com/img.jpg' required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="cDuration" className="block text-sm font-semibold text-gray-700">
              Course Duration
            </label>
            <input type="text" name="cDuration" value={cDuration} onChange={handleChange} placeholder='eg. 3 Months' required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="cTrainer" className="block text-sm font-semibold text-gray-700">
              Course Trainer
            </label>
            <input type="text" name="cTrainer" value={cTrainer} onChange={handleChange} placeholder='Enter trainer name' required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="cDescription" className="block text-sm font-semibold text-gray-700">
              Course Description
            </label>
            <textarea type="text" name="cDescription" value={cDescription} onChange={handleChange}
              row="4"
              placeholder='Enter course description' required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-y min-h-28"
            />
          </div>

          <div className="pt-3">
            <button type='submit'
              className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 active:scale-[0.98] transition duration-200 shadow-md"
            >
              Add Course
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default AddCourse
