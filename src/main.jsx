import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Login from './Component/Login/Login.jsx';
import Home from './Component/Navbar/Home.jsx';
import Root from './Layout/Root.jsx';

const router = createBrowserRouter([
  {
    path: "/",
   Component:Root,
  children:[
    {
      index:true,
      path:"/",
      Component:Home
    },
    {
      path:"Login",
      Component:Login

    }
  ]
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />,
  </StrictMode>,
)
