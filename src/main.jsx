import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'


import {
  
  RouterProvider,
} from "react-router";
import { router } from './component/Route/Route.jsx';
import AuthProvider from './assets/Context/AuthProvider.jsx';
import { ToastContainer } from 'react-toastify';
import TemeProvider from "./assets/ThemeContext/TemeProvider.jsx"


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <TemeProvider>
        <>
         <RouterProvider router={router} />
          <ToastContainer />
        </>
      </TemeProvider>
    </AuthProvider>
  </StrictMode>,
)
