
import React, { useContext } from 'react'
import { UserProvider } from '../context/UserContext'
import { CourseProvider } from '../context/CourseContext'
import { FaUserTie, FaClock, FaBookOpen, FaRupeeSign } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const CourseCard = ({data}) => {
    let {user}=useContext(UserProvider)
    let {deleteById}=useContext(CourseProvider)

  return (
    <div className="group bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      {/* Course Image */}
      <div className="relative w-full h-52 bg-gray-100 overflow-hidden">
        <img
          src={data.cImg}
          alt={data.cName}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        <span className="absolute top-4 right-4 bg-indigo-600 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg">
          <FaBookOpen className="inline mr-2" />
          Course
        </span>
      </div>

      {/* Course Details */}
      <div className="p-6">

        <h2 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-indigo-600 transition">
          {data.cName}
        </h2>

        <p className="text-sm text-gray-500 leading-relaxed mb-5 line-clamp-3">
          {data.cDescription}
        </p>

        {/* Duration and Trainer */}
        <div className="space-y-3 border-t border-gray-100 pt-4">

          <div className="flex items-center gap-3 text-gray-600">
            <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <FaClock />
            </span>
            <div>
              <p className="text-xs text-gray-400">Duration</p>
              <p className="text-sm font-semibold text-gray-700">
                {data.cDuration}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-600">
            <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-purple-50 text-purple-600">
              <FaUserTie />
            </span>
            <div>
              <p className="text-xs text-gray-400">Trainer</p>
              <p className="text-sm font-semibold text-gray-700">
                {data.cTrainer}
              </p>
            </div>
          </div>

        </div>

        {/* Price */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-400 font-medium">Course Fee</p>
            <p className="text-2xl font-extrabold text-indigo-600 flex items-center">
              <FaRupeeSign className="text-lg mr-1" />
              {data.cPrice}
            </p>
          </div>

          
        </div>

        <div className="flex items-center gap-3 mt-5 pt-4 border-t border-gray-100">

            {user?.role=="user" && (
            <Link
                to={`/course/${data.id}`}
                className="inline-block px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg transition duration-200"
            >
                View Course
            </Link>
            )}

            {user?.role=="admin" && (
            <Link
                to={`/update/${data.id}`}
                className="inline-block px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg transition duration-200"
            >
                Update Course
            </Link>
            )}

            {user?.role=="admin" && (
            <button
                onClick={()=>{deleteById(data.id)}}
                className="px-5 py-2.5 bg-red-500 text-white text-sm font-semibold rounded-lg shadow-md hover:bg-red-600 hover:shadow-lg active:scale-95 transition duration-200"
            >
                Delete
            </button>
            )}
        </div>

      </div>
    </div>
  )
}

export default CourseCard
