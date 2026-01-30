import React from 'react'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Home from './HomeComponent/Home/Home'
import Fruits from './HomeComponent/Fruits/Fruits'
import Dairy from './HomeComponent/Dairy/Dairy'
import SeaFood from './HomeComponent/SeaFood/SeaFood'
import AllProducts from './HomeComponent/AllProducts/AllProducts'
import Layout from './HomeComponent/Layout/Layout'

function App() {

  const router = createBrowserRouter([
    {
      path:'/',

      element: <Layout />,

      children: [
    {
      path:'/',

      element: <Home />

    },
    {
      path:'/fruits',

      element: <Fruits />

    },
    {
      path:'/dairy',

      element: <Dairy />

    },
     {
      path:'/sea-food',

      element: <SeaFood />

    },
    {
      path:'/all-products',

      element: <AllProducts />

    },]
    },
  
  ])
  return <RouterProvider router={router}/>
}

export default App
