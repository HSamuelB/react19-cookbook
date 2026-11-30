
import { useLoaderData, Link, useNavigate } from 'react-router'
import { getRecipe } from '../services/recipesApi'
import { useState } from 'react'
import { deleteRecipe } from '../services/recipesApi'
import { toast } from 'react-toastify'

async function recipeLoader({ params }) {

    return await getRecipe(params.id)

}

function RecipePage() {

    const recipe = useLoaderData()

    const navigate = useNavigate()
    const [deleting, setDeleting] = useState(false)
    const [deleteError, setDeleteError] = useState(null)

    async function handleDelete() {

        const confirmed = window.confirm(
            `¿Estás seguro de eliminar "${recipe.title}"?`
        )

        if (!confirmed) return

        setDeleting(true)
        setDeleteError(null)

        try {

            await deleteRecipe(recipe.id)

            toast.success("Receta eliminada correctamente")

            navigate('/recipes')

        } catch (err) {

            setDeleteError(err.message)

        } finally {

            setDeleting(false)

        }
    }

    return (
        <main className="max-w-6xl mx-auto px-4 py-8">

            <Link
                to="/recipes"
                className="inline-block text-green-700 font-medium mb-6 hover:underline"
            >
                ← Volver a las recetas
            </Link>

            <Link
                to={`/edit-recipe/${recipe.id}`}
                className="inline-flex items-center bg-amber-500 hover:bg-amber-600 text-white font-semibold px-5 py-2 rounded-lg ml-4"
            >
                Editar receta
            </Link>

            <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg ml-2 disabled:opacity-50"
            >
                {deleting ? "Eliminando..." : "Eliminar receta"}
            </button>

            {deleteError && (
                <p role="alert" className="bg-red-50 text-red-700 p-4 rounded-lg mt-4">
                    {deleteError}
                </p>
            )}

            <section className="bg-green-900 text-white rounded-2xl p-8 mb-6">

                <span className="bg-green-700 px-3 py-1 rounded-full text-sm">
                    {recipe.category}
                </span>

                <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-4">
                    {recipe.title}
                </h1>

                <p className="text-green-100 leading-relaxed">
                    {recipe.description}
                </p>

            </section>

            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

                <div className="bg-green-50 rounded-xl p-5">
                    <p className="text-sm text-green-700">Preparación</p>
                    <p className="text-xl font-bold">
                        {recipe.prepTime} minutos
                    </p>
                </div>

                <div className="bg-green-50 rounded-xl p-5">
                    <p className="text-sm text-green-700">Dificultad</p>
                    <p className="text-xl font-bold">
                        {recipe.difficulty}
                    </p>
                </div>

                <div className="bg-green-50 rounded-xl p-5">
                    <p className="text-sm text-green-700">Porciones</p>
                    <p className="text-xl font-bold">
                        {recipe.servings}
                    </p>
                </div>

            </section>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <section className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">

                    <h2 className="text-2xl font-bold mb-4">
                        Ingredientes
                    </h2>

                    <ul className="space-y-3">
                        {recipe.ingredients.map((ingredient, index) => (
                            <li
                                key={index}
                                className="border-b border-gray-100 pb-3"
                            >
                                <span className="font-medium">
                                    {ingredient.name}
                                </span>

                                <p className="text-sm text-gray-500">
                                    {ingredient.quantity}
                                </p>
                            </li>
                        ))}
                    </ul>

                </section>

                <section className="md:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">

                    <h2 className="text-2xl font-bold mb-4">
                        Preparación
                    </h2>

                    <ol className="space-y-5">
                        {recipe.steps.map((step, index) => (
                            <li key={index} className="flex gap-4">

                                <span className="bg-green-100 text-green-800 font-bold rounded-full w-9 h-9 flex items-center justify-center shrink-0">
                                    {index + 1}
                                </span>

                                <p className="text-gray-700 pt-1">
                                    {step}
                                </p>

                            </li>
                        ))}
                    </ol>

                </section>

            </div>

            <section className="bg-gray-50 rounded-2xl p-6 mt-6">

                <h2 className="text-xl font-bold mb-3">
                    Sobre el autor
                </h2>

                <p className="font-semibold">
                    {recipe.author.name}
                </p>

                <p className="text-gray-600">
                    {recipe.author.bio}
                </p>

                <p className="text-green-700 text-sm mt-2">
                    {recipe.author.email}
                </p>

            </section>

        </main>
    )
}

export default RecipePage
export { recipeLoader }
