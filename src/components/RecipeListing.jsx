import { useState, useEffect } from 'react'
import { ClipLoader } from 'react-spinners'
import RecipeCard from './RecipeCard'

function RecipeListing({isHome = false}){
    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

        useEffect(()=>{
                async function getRecipes() {
                try {
                    const url = isHome ? '/api/recipes?_sort=-createdAt' : '/api/recipes'
                    const response = await fetch(url)

                    if (!response.ok) {
                        throw new Error("No se pudieron obtener las recetas")
                    }

                    const data = await response.json()

                    setRecipes(isHome ? data.slice(0,3) : data)

                } catch (err) {
                    setError(err.message)
                } finally{
                    setLoading(false)
                }
            }

            getRecipes()
        }, [isHome])

    return (
    <>
    {loading && <div className="flex justify-center py-16"><ClipLoader color="#15803d" size={40} /></div>}
    {error && <p className="rounded-xl border border-red-200 bg-red-50 text-red-800 p-5">{error}</p>}
    {!loading && !error && recipes.length === 0 &&(
      <p className="rounded-xl border border-dashed border-slate-300 bg-white text-slate-600 text-center p-10">No hay recetas disponibles</p>
    )}

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
    {!loading && !error && recipes.map((recipe)=>{
      return (
        <RecipeCard key={recipe.id} id={recipe.id} title={recipe.title} prepTime={recipe.prepTime} 
        difficulty={recipe.difficulty} description={recipe.description}/>
      )
    })}
    </div>
    </>
    )
}

export default RecipeListing