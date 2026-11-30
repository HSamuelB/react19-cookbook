import RecipeForm from '../components/RecipeForm'
import { Link, useLoaderData, useNavigate } from 'react-router'
import { updateRecipe } from '../services/recipesApi'
import { toast } from 'react-toastify'

function EditRecipePage() {

    const recipe = useLoaderData()
    const navigate = useNavigate()

    async function handleUpdate(updatedData) {

        const updatedRecipe = {
            ...recipe,
            ...updatedData
        }

        await updateRecipe(recipe.id, updatedRecipe)

        toast.success("Receta actualizada correctamente")

        navigate(`/recipes/${recipe.id}`)
    }

    return (
        <main className="max-w-4xl mx-auto px-4 py-8">

            <Link
                to={`/recipes/${recipe.id}`}
                className="text-green-700 hover:underline"
            >
                ← Volver a la receta
            </Link>

            <h1 className="text-4xl font-bold text-green-900 mt-6 mb-2">
                Editar receta
            </h1>

            <p className="text-gray-600 mb-8">
                Modifica la información de {recipe.title}.
            </p>

            <RecipeForm
                key={recipe.id}
                initialRecipe={recipe}
                onSubmit={handleUpdate}
                submitLabel="Guardar cambios"
            />

        </main>
    )
}

export default EditRecipePage