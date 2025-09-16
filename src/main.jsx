import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider} from 'react-router-dom'
import Dashboard from './Pages/Dashboard/Dashboard.jsx'
import Connexion from './Pages/Connexion/Connexion.jsx'
import Inscription from './Pages/Inscription/Inscription.jsx'
import { Toaster } from 'react-hot-toast'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient();

// creation de l'objet browserRouter

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Dashboard/>,
    },
    {
      path: "/Connexion",
      element: <Connexion/>,
    },
    {
      path: "/Inscription",
      element: <Inscription/>,
    },
  ]
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
    <Toaster />
    <RouterProvider router={router}>
    </RouterProvider>
    </QueryClientProvider>
  </StrictMode>,
)
