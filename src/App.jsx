import { useState, useEffect } from 'react'
import { ClipLoader } from 'react-spinners'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import RecipeCard from './components/RecipeCard'

function App(){

const [recipes, setRecipes] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)

  useEffect(()=>{
        async function getRecipes() {
          try {
              const response = await fetch("/api/recipes")

              if (!response.ok) {
                  throw new Error("No se pudieron obtener las recetas")
              }

              const data = await response.json()

              setRecipes(data)

          } catch (err) {
              setError(err.message)
          } finally{
            setLoading(false)
          }
      }

      getRecipes()
  }, [])



  return(
    <>
    <Navbar/>
    <Hero/>

    {loading && <ClipLoader color="#15803d" size={40} />}
    {error && <p>{error}</p>}
    {!loading && !error && recipes.length === 0 &&(
      <p>No hay recetas disponibles</p>
    )}

    {!loading && !error && recipes.map((recipe)=>{
      return (
        <RecipeCard key={recipe.id} title={recipe.title} prepTime={recipe.prepTime} 
        difficulty={recipe.difficulty} description={recipe.description}/>
      )
    })}

    </>
  )
}

export default App
