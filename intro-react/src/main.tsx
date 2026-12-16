
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import RegisterPage from './pages/register/index.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router';
import LandingPage from './pages/register/landing-page/landing-page.tsx';
import HomePage from './App.tsx';
import Login from './pages/login/login.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />
  },
  {
    path: '/register',
    element: <RegisterPage/>
  },
  {
    path: '/landing',
    element: <LandingPage />
  },
    {
    path: '/homepage',
    element: <HomePage />
  },
    {
    path: '/login', 
  element: <Login />
 }
])

createRoot(document.getElementById('root')!).render(
<RouterProvider router={router} />  
)
