import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import RecipesPage from './pages/RecipesPage'
import RecipePage from './pages/RecipePage'
import recipeLoader from './loaders/recipeLoader'
import AddRecipePage from './pages/AddRecipePage'
import NotFoundPage from './pages/NotFoundPage'
import ErrorPage from './pages/ErrorPage'
import EditRecipePage from './pages/EditRecipePage'
import FavoritesPage from './pages/FavoritesPage'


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
            path: 'edit-recipe/:id',
            element: <EditRecipePage />,
            loader: recipeLoader,
            errorElement: <ErrorPage />
        },
        {
            path: 'favorites',
            element: <FavoritesPage />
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
