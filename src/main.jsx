import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Auth from './pages/Auth'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Root from './pages/Root'
import ListItems from './pages/ListItems'
import AddItem from './pages/AddItem'
import EditItem from './pages/EditItem'

const routes = createBrowserRouter([
  {
    path : "/" ,
    element : <Auth /> ,
    children : [
      {
        path : "" , 
        element : <Login />
      },
      {
        path : "signup" , 
        element : <SignUp />
      }
    ]
  },
  {
    path : "/dashboard" , 
    element : <Root /> ,
    children : [
      {
        path : "" , 
        element : <ListItems />
      },
      {
        path : "add" , 
        element : <AddItem />
      },
      {
        path : "edit/:id" , 
        element : <EditItem />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
)
