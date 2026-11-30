import { useState, useEffect } from 'react'
import { ClipLoader } from 'react-spinners'
import RecipeCard from './RecipeCard'
import { getRecipes } from '../services/recipesApi'
import RecipeFilters from './RecipeFilters'

function RecipeListing({isHome = false, onlyFavorites=false}){
    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('Todas')
    const [difficulty, setDifficulty] = useState('Todas')

        useEffect(() => {

            async function loadRecipes() {

                try {
                    setLoading(true)
                    setError(null)

                    const data = await getRecipes(isHome)

                    setRecipes(isHome ? data.slice(0, 3) : data)

                } catch (err) {
                    setError(err.message)

                } finally {
                    setLoading(false)
                }
            }

            loadRecipes()

        }, [isHome])

        const filteredRecipes = recipes.filter(recipe => {

        const matchesTitle = recipe.title
            .toLowerCase()
            .includes(search.trim().toLowerCase())

        const matchesCategory =
            category === 'Todas' || recipe.category === category

        const matchesDifficulty =
            difficulty === 'Todas' || recipe.difficulty === difficulty

        const matchesFavorite = !onlyFavorites || recipe.favorite === true

        return matchesTitle
            && matchesCategory
            && matchesDifficulty
            && matchesFavorite
    })


    function handleFavoriteChange(updatedRecipe) {

        setRecipes(previous =>
            previous.map(recipe =>
                recipe.id === updatedRecipe.id
                    ? updatedRecipe
                    : recipe
            )
        )
    }

    const totalRecipes = onlyFavorites
    ? recipes.filter(recipe => recipe.favorite).length
    : recipes.length

    return (
    <>

    {!isHome && (
        <RecipeFilters
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            difficulty={difficulty}
            setDifficulty={setDifficulty}
        />
    )}


    {!isHome && !loading && !error && (
        <p className="text-sm text-gray-500 mb-4">
            Mostrando {filteredRecipes.length} de {totalRecipes} recetas
        </p>
    )}

    {loading && (
        <div className="flex justify-center py-16">
            <ClipLoader color="#15803d" size={40} />
        </div>
    )}

    {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 text-red-800 p-5">
            {error}
        </p>
    )}

    {!loading && !error && filteredRecipes.length === 0 && (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white text-slate-600 text-center p-10">
            {recipes.length === 0
                ? "Todavía no hay recetas publicadas"
                : onlyFavorites && !recipes.some(recipe => recipe.favorite)
                ? "Todavía no tienes recetas favoritas"
                : "No se encontraron recetas con estos filtros"}
        </p>
    )}

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
        {!loading && !error && filteredRecipes.map(recipe => {
            return (
                <RecipeCard
                    key={recipe.id}
                    id={recipe.id}
                    title={recipe.title}
                    prepTime={recipe.prepTime}
                    difficulty={recipe.difficulty}
                    description={recipe.description}
                    favorite={recipe.favorite}
                    onFavoriteChange={handleFavoriteChange}
                />
            )
        })}
    </div>

    </>
    )
}

export default RecipeListing