
import React, { useContext } from 'react'
import { CourseProvider } from '../context/CourseContext'
import CourseCard from '../components/CourseCard'

const CourseList = () => {

  let { allCourses }=useContext(CourseProvider)

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Explore Our Courses
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {allCourses?.map((course)=>{
            return <CourseCard key={course.id} data={course}/>
          })}

        </div>

      </div>
    </div>
  )
}

export default CourseList
