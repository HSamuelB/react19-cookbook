import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import RecipesPage from './pages/RecipesPage'
import NotFoundPage from './pages/NotFoundPage'


  const router = createBrowserRouter([
    {
      path: '/',
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <HomePage/>
        },
        {
          path: 'recipes',
          element: <RecipesPage/>
        },
        {
          path: '*',
          element: <NotFoundPage/>
        }
      ]
    }
  ])


function App(){
  return <RouterProvider router={router} />
}

export default App
