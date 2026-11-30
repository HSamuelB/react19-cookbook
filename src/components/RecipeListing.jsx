
import { useState, useEffect } from 'react'
import { ClipLoader } from 'react-spinners'
import RecipeCard from './RecipeCard'
import RecipeFilters from './RecipeFilters'
import Pagination from './Pagination'
import { getRecipes, getPaginatedRecipes } from '../services/recipesApi'

function RecipeListing({
    isHome = false,
    onlyFavorites = false
}) {

    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('Todas')
    const [difficulty, setDifficulty] = useState('Todas')

    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [totalRecipes, setTotalRecipes] = useState(0)

    const [refresh, setRefresh] = useState(0)

    useEffect(() => {

        let ignore = false

        async function loadRecipes() {

            try {

                setLoading(true)
                setError(null)

                if (isHome) {

                    const data = await getRecipes(true)

                    if (ignore) return

                    setRecipes(data.slice(0, 3))

                } else {

                    const result = await getPaginatedRecipes({
                        page,
                        search,
                        category,
                        difficulty,
                        onlyFavorites
                    })

                    if (ignore) return

                    if (page > Math.max(1, result.pages)) {
                        setPage(Math.max(1, result.pages))
                        return
                    }

                    setRecipes(result.data)
                    setTotalPages(result.pages)
                    setTotalRecipes(result.items)
                }

            } catch (err) {

                if (!ignore) {
                    setError(err.message)
                }

            } finally {

                if (!ignore) {
                    setLoading(false)
                }

            }
        }

        loadRecipes()

        return () => {
            ignore = true
        }

    }, [isHome, onlyFavorites, page, search, category, difficulty, refresh])

    function handleSearchChange(value) {
        setSearch(value)
        setPage(1)
    }

    function handleCategoryChange(value) {
        setCategory(value)
        setPage(1)
    }

    function handleDifficultyChange(value) {
        setDifficulty(value)
        setPage(1)
    }

    function handleFavoriteChange(updatedRecipe) {

        setRecipes(previous =>
            previous.map(recipe =>
                recipe.id === updatedRecipe.id
                    ? updatedRecipe
                    : recipe
            )
        )

        if (onlyFavorites) {
            setRefresh(previous => previous + 1)
        }
    }

    const hasFilters =
        search.trim() !== '' ||
        category !== 'Todas' ||
        difficulty !== 'Todas'

    return (
        <>

            {!isHome && (
                <RecipeFilters
                    search={search}
                    setSearch={handleSearchChange}
                    category={category}
                    setCategory={handleCategoryChange}
                    difficulty={difficulty}
                    setDifficulty={handleDifficultyChange}
                />
            )}

            {!isHome && !loading && !error && (
                <p className="text-sm text-gray-500 mb-4">
                    Mostrando {recipes.length} de {totalRecipes} recetas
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

            {!loading && !error && recipes.length === 0 && (
                <p className="rounded-xl border border-dashed border-slate-300 bg-white text-slate-600 text-center p-10">
                    {hasFilters
                        ? "No se encontraron recetas con estos filtros"
                        : onlyFavorites
                            ? "Todavía no tienes recetas favoritas"
                            : "Todavía no hay recetas publicadas"}
                </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">

                {!loading && !error && recipes.map(recipe => (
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
                ))}

            </div>

            {!isHome && !loading && !error && (
                <Pagination
                    page={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                />
            )}

        </>
    )
}

export default RecipeListing
