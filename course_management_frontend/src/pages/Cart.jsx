import React, { useContext, useEffect, useState } from 'react'
import { UserProvider } from '../context/UserContext'
import axios from 'axios'

const Cart = () => {
    let {user}=useContext(UserProvider)

    let [cart,setCart]=useState([])

    let getCart=async()=>{
        let res=await axios.get(`${import.meta.env.VITE_API_URL}/cart?userId=${user.id}`)
        setCart(res.data)
    }

    let removeFromCart = async (id) => {
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/cart/${id}`)

            // Remove the course from the local cart state
            setCart((prevCart) => {
            return prevCart.filter((course) => course.id !== id)
            })

        } catch (error) {
            console.error(error)
        }
    }

    useEffect(()=>{
        getCart()
    },[])

    let total = cart.reduce((sum, course) => {
    return sum + Number(course.cPrice) * Number(course.quantity || 1)
    }, 0)

    let changeQuantity = async (course, change) => {
    let newQuantity = Number(course.quantity || 1) + change

    try {
        if (newQuantity === 0) {
        await axios.delete(`${import.meta.env.VITE_API_URL}/cart/${course.id}`)

        setCart((prevCart) => {
            return prevCart.filter((item) => item.id !== course.id)
        })
        } else {
        await axios.patch(`${import.meta.env.VITE_API_URL}/cart/${course.id}`, {
            quantity: newQuantity
        })

        setCart((prevCart) => {
            return prevCart.map((item) => {
            if (item.id === course.id) {
                return { ...item, quantity: newQuantity }
            }
            return item
            })
        })
        }
    } catch (error) {
        console.error(error)
    }
    }

    return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          My Cart
        </h1>

        {cart.length === 0 ? (

          <div className="bg-white rounded-2xl shadow-md p-10 text-center">
            <h2 className="text-xl font-semibold text-gray-700">
              Your cart is empty!
            </h2>
            <p className="text-gray-500 mt-2">
              Enroll in a course to get started.
            </p>
          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Cart Courses */}
            <div className="lg:col-span-2 space-y-5">

              {cart.map((course) => (

                <div
                  key={course.id}
                  className="bg-white rounded-xl shadow-md border border-gray-100 p-5 flex flex-col sm:flex-row gap-5"
                >

                  <img
                    src={course.cImg}
                    alt={course.cName}
                    className="w-full sm:w-40 h-36 object-cover rounded-lg"
                  />

                  <div className="flex-1 space-y-3">

                    <h2 className="text-xl font-bold text-gray-800">
                      {course.cName}
                    </h2>

                    <p className="text-sm text-gray-500">
                      {course.cDescription}
                    </p>

                    <p className="text-sm text-gray-600">
                      Duration: {course.cDuration}
                    </p>

                    <p className="text-sm text-gray-600">
                      Trainer: {course.cTrainer}
                    </p>

                    <p className="text-lg font-bold text-indigo-600">
                      ₹{course.cPrice}
                    </p>

                    <div className="flex items-center gap-3 mt-3">

                    <button
                        onClick={() => changeQuantity(course, -1)}
                        className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                    >
                        -
                    </button>

                    <span className="font-semibold">
                        {course.quantity || 1}
                    </span>

                    <button
                        onClick={() => changeQuantity(course, 1)}
                        className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                    >
                        +
                    </button>

                    </div>


                  </div>

                  <p>Quantity: {course.quantity || 1}</p>

                  <p>
                    Subtotal: ₹{Number(course.cPrice) * Number(course.quantity || 1)}
                  </p>

                  <button onClick={() => removeFromCart(course.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                  Remove
                  </button>

                </div>

              ))}

            </div>

            {/* Cart Summary */}
            <div className="h-fit bg-white rounded-2xl shadow-md border border-gray-100 p-6">

              <h2 className="text-xl font-bold text-gray-800 mb-6">
                Cart Summary
              </h2>

              <div className="flex justify-between text-gray-600 mb-4">
                <span>Total Courses</span>
                <span className="font-semibold">{cart.length}</span>
              </div>

              <div className="flex justify-between text-gray-600 mb-5">
                <span>Total Amount</span>
                <span className="font-bold text-indigo-600">
                  ₹{total}
                </span>
              </div>

              <div className="border-t border-gray-200 pt-5">

                <button
                  className="w-full rounded-xl bg-blue-600 px-6 py-3 font-bold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
                >
                  Buy Now
                </button>

              </div>

            </div>

          </div>

        )}

      </div>
    </div>
  )
}

export default Cart
