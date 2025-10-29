import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { Layout } from './layout.jsx';
import Home from './components/home/home.jsx';  
import About from './components/about/about.jsx'; 
import Contact from './components/contact/contact.jsx';
import { User } from './components/user/user.jsx';
import Github from './components/github/github.jsx';
import { githubInfoLoader } from './components/github/github.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '',
        element: <Home />, 
      },
      {
        path: 'about',
        element: <About />, 
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: 'user/:userid',
        element:<User/>,
      },
      {
        loader:githubInfoLoader,
        path: 'Github',
        element:<Github/>,
      }
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
