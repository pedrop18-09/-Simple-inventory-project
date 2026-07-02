import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import ProductDetailsPage from './pages/ProductDetailsPage.jsx'
import SupplierDetailsPage from './pages/SupplierDetailsPage.jsx'
import CreateProductPage from './pages/CreateProductPage.jsx'
import CreateSupplierPage from './pages/CreateSupplierPage.jsx'

const router = createBrowserRouter([
  {
    path: "/home",
    element: <App></App>  
  },
  {
    path: "/createproduct",
    element: <CreateProductPage></CreateProductPage>
  },
  {
    path: "/createsupplier",
    element: <CreateSupplierPage></CreateSupplierPage>
  },
  {
        path: "/product/:id",
        element: <ProductDetailsPage></ProductDetailsPage>
  },
  {
        path: "/supplier/:id",
        element: <SupplierDetailsPage></SupplierDetailsPage>
  }
])

createRoot(document.getElementById('root')).render(

    <RouterProvider router={router}></RouterProvider>

)
