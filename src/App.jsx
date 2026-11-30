import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import RecipesPage from './pages/RecipesPage'
import RecipePage, {recipeLoader} from './pages/RecipePage'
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
            path: 'recipes/:id',
            element: <RecipePage />,
            loader: recipeLoader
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
