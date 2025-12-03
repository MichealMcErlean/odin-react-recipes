import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider
} from 'react-router';
import HoneyMustardChicken from './routes/HoneyMustardChicken.jsx';
import GrilledCheeseSandwich from './routes/GrilledCheeseSandwich.jsx'
import DrPepperCake from './routes/DrPepperCake.jsx';
import RouterIndex from './routes/RouterIndex.jsx';

const router = createBrowserRouter([
  {
    path:"/",
    element: <App />,
    children: [
      { index: true, element: <RouterIndex />},
      {
        path: "/recipe-honey-mustard-chicken",
        element: <HoneyMustardChicken />,
      },
      {
        path: "/recipe-grilled-cheese-sandwich",
        element: <GrilledCheeseSandwich />
      },
      {
        path: "/recipe-dr-pepper-cake",
        element: <DrPepperCake />
      },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
