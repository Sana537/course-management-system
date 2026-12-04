import React from 'react'
import Layout from './pages/Layout'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import CourseList from './pages/CourseList'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import AddCourse from './pages/AddCourse'
import PageNotFound from './pages/PageNotFound'
import Cart from './pages/Cart'
import CourseDetails from './pages/CourseDetails'
import UpdateCourse from './pages/UpdateCourse'
import ProtectedRoute from './routes/ProtectedRoute'
import PrivateRoute from './routes/PrivateRoute'



let myRoute=createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
            {
                path:"/",
                element:<ProtectedRoute>
                    <CourseList/>
                </ProtectedRoute>
            },
            {
                path:"/login",
                element:<Login/>
            },
            {
                path:"/signup",
                element:<SignUp/>
            },
            {
                path:"/addcourse",
                element:<PrivateRoute>
                    <AddCourse/>
                </PrivateRoute>
            },
            {
                path:"/cart",
                element:<ProtectedRoute>
                    <Cart/>
                </ProtectedRoute>
            },
            {
                path:"/course/:id",
                element:<ProtectedRoute>
                    <CourseDetails/>
                </ProtectedRoute>
            },
            {
                path:"/update/:id",
                element:<PrivateRoute>
                    <UpdateCourse/>
                </PrivateRoute>
            },
            {
                path:"/*",
                element:<PageNotFound/>
            }
        ]
    }
])

const App = () => {
  return <RouterProvider router={myRoute} ></RouterProvider>
}

export default App
