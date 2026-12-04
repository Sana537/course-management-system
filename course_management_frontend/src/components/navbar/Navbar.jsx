import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { UserProvider } from '../../context/UserContext'

const Navbar = () => {

  let {user, logout}=useContext(UserProvider)

  return (
    <div className="flex items-center gap-8 text-base font-medium text-gray-600">

      <NavLink
        to="/"
        className={({isActive}) =>
          isActive
            ? "text-indigo-600 font-semibold"
            : "hover:text-indigo-600 transition duration-200"
        }
      >
        Courses
      </NavLink>

      {user?.role=="user" && (
        <Link
          to="/cart"
          className="hover:text-indigo-600 transition duration-200"
        >
          Cart
        </Link>
      )}

      {user?.role=="admin" && (
        <NavLink
          to="/addcourse"
          className={({isActive}) =>
            isActive
              ? "text-indigo-600 font-semibold"
              : "hover:text-indigo-600 transition duration-200"
          }
        >
          Add Course
        </NavLink>
      )}

      {user ? (
        <button
          onClick={logout}
          className="px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200"
        >
          Logout
        </button>
      ):(
        <>
          <Link
            to="/login"
            className="hover:text-indigo-600 transition duration-200"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-200"
          >
            Sign Up
          </Link>
        </>
      )}

      {user && (
        <button className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center border border-indigo-200">
          { user?.username?.charAt(0).toUpperCase() }
        </button>
      )}

    </div>
  )
}

export default Navbar