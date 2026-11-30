import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import RecipesPage from './pages/RecipesPage'
import RecipePage, {recipeLoader} from './pages/RecipePage'
import AddRecipePage from './pages/AddRecipePage'
import NotFoundPage from './pages/NotFoundPage'
import ErrorPage from './pages/ErrorPage'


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
            loader: recipeLoader,
            errorElement: <ErrorPage />
        },
        {
            path: 'add-recipe',
            element: <AddRecipePage />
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
