
import { useState } from 'react'
import { toast } from 'react-toastify'

function RecipeForm({ onSubmit,
    initialRecipe = null,
    submitLabel = "Publicar receta" }) {

const [form, setForm] = useState(() => ({
    title: initialRecipe?.title ?? '',
    category: initialRecipe?.category ?? 'Desayuno',
    difficulty: initialRecipe?.difficulty ?? 'Fácil',
    prepTime: initialRecipe?.prepTime ?? '',
    servings: initialRecipe?.servings ?? '',
    description: initialRecipe?.description ?? '',

    ingredients: initialRecipe?.ingredients.map(ingredient => ({
        id: crypto.randomUUID(),
        name: ingredient.name,
        quantity: ingredient.quantity
    })) ?? [
        { id: crypto.randomUUID(), name: '', quantity: '' }
    ],

    steps: initialRecipe?.steps.map(step => ({
        id: crypto.randomUUID(),
        text: step
    })) ?? [
        { id: crypto.randomUUID(), text: '' }
    ],

    authorName: initialRecipe?.author.name ?? '',
    authorBio: initialRecipe?.author.bio ?? '',
    authorEmail: initialRecipe?.author.email ?? ''
}))

        const [submitting, setSubmitting] = useState(false)
        const [error, setError] = useState(null)

    function handleChange(e) {

        const { name, value } = e.target

        setForm(previous => ({
            ...previous,
            [name]: value
        }))
    }

    function addIngredient() {

    const newIngredient = {
        id: crypto.randomUUID(),
        name: '',
        quantity: ''
    }

    setForm(previous => ({
        ...previous,
        ingredients: [
            ...previous.ingredients,
            newIngredient
        ]
    }))
}

function updateIngredient(id, field, value) {

    setForm(previous => ({
        ...previous,
        ingredients: previous.ingredients.map(ingredient =>
            ingredient.id === id
                ? { ...ingredient, [field]: value }
                : ingredient
        )
    }))
}

function removeIngredient(id) {

    setForm(previous => ({
        ...previous,
        ingredients: previous.ingredients.filter(
            ingredient => ingredient.id !== id
        )
    }))
}

function addStep() {

    const newStep = {
        id: crypto.randomUUID(),
        text: ''
    }

    setForm(previous => ({
        ...previous,
        steps: [...previous.steps, newStep]
    }))
}

function updateStep(id, value) {

    setForm(previous => ({
        ...previous,
        steps: previous.steps.map(step =>
            step.id === id
                ? { ...step, text: value }
                : step
        )
    }))
}

function removeStep(id) {

    setForm(previous => ({
        ...previous,
        steps: previous.steps.filter(
            step => step.id !== id
        )
    }))
}

async function handleSubmit(e) {

    e.preventDefault()

    setSubmitting(true)
    setError(null)

    try {

        const recipe = {
            title: form.title.trim(),
            category: form.category,
            difficulty: form.difficulty,
            prepTime: Number(form.prepTime),
            servings: Number(form.servings),
            description: form.description.trim(),

            ingredients: form.ingredients.map(
                ({ name, quantity }) => ({
                    name: name.trim(),
                    quantity: quantity.trim()
                })
            ),

            steps: form.steps.map(step => step.text.trim()),

            author: {
                name: form.authorName.trim(),
                bio: form.authorBio.trim(),
                email: form.authorEmail.trim()
            }
        }

        if (
            !recipe.title ||
            !recipe.description ||
            !recipe.author.name ||
            recipe.ingredients.some(ing => !ing.name || !ing.quantity) ||
            recipe.steps.some(step => !step)
        ) {
            throw new Error("Completa todos los campos obligatorios")
        }

        await onSubmit(recipe)

    } catch (err) {

        setError(err.message)
        toast.error(err.message)

    } finally {

        setSubmitting(false)

    }
}

    const inputStyle = "w-full border border-gray-300 rounded-lg px-4 py-3 mt-1 focus:outline-none focus:ring-2 focus:ring-green-500"

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6"
        >

            <h2 className="text-2xl font-bold text-green-900">
                Información general
            </h2>

            <div>
                <label htmlFor="title">Nombre de la receta</label>
                <input
                    id="title"
                    name="title"
                    type="text"
                    value={form.title}
                    onChange={handleChange}
                    className={inputStyle}
                    required
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>
                    <label htmlFor="category">Categoría</label>
                    <select
                        id="category"
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        className={inputStyle}
                    >
                        <option>Desayuno</option>
                        <option>Almuerzo</option>
                        <option>Cena</option>
                        <option>Postre</option>
                        <option>Bebida</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="difficulty">Dificultad</label>
                    <select
                        id="difficulty"
                        name="difficulty"
                        value={form.difficulty}
                        onChange={handleChange}
                        className={inputStyle}
                    >
                        <option>Fácil</option>
                        <option>Media</option>
                        <option>Difícil</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="prepTime">
                        Tiempo de preparación (minutos)
                    </label>
                    <input
                        id="prepTime"
                        name="prepTime"
                        type="number"
                        min="1"
                        value={form.prepTime}
                        onChange={handleChange}
                        className={inputStyle}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="servings">Porciones</label>
                    <input
                        id="servings"
                        name="servings"
                        type="number"
                        min="1"
                        max="20"
                        value={form.servings}
                        onChange={handleChange}
                        className={inputStyle}
                        required
                    />
                </div>

            </div>

            <div>
                <label htmlFor="description">Descripción</label>
                <textarea
                    id="description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    className={inputStyle}
                    rows="4"
                    required
                />
            </div>

            <h2 className="text-2xl font-bold text-green-900 border-t pt-6">
                Ingredientes y preparación
            </h2>


<div className="space-y-3">

    <h3 className="font-semibold text-lg">
        Ingredientes
    </h3>

    {form.ingredients.map(ingredient => (
        <div
            key={ingredient.id}
            className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_auto] gap-2 items-end"
        >

            <div>
                <label htmlFor={`name-${ingredient.id}`}>
                    Ingrediente
                </label>

                <input
                    id={`name-${ingredient.id}`}
                    type="text"
                    placeholder="Ej. Harina"
                    value={ingredient.name}
                    onChange={e => updateIngredient(
                        ingredient.id,
                        'name',
                        e.target.value
                    )}
                    className={inputStyle}
                    required
                />
            </div>

            <div>
                <label htmlFor={`quantity-${ingredient.id}`}>
                    Cantidad
                </label>

                <input
                    id={`quantity-${ingredient.id}`}
                    type="text"
                    placeholder="Ej. 200 g"
                    value={ingredient.quantity}
                    onChange={e => updateIngredient(
                        ingredient.id,
                        'quantity',
                        e.target.value
                    )}
                    className={inputStyle}
                    required
                />
            </div>

            <button
                type="button"
                onClick={() => removeIngredient(ingredient.id)}
                disabled={form.ingredients.length === 1}
                className="bg-red-50 text-red-700 px-4 py-3 rounded-lg disabled:opacity-40"
            >
                Eliminar
            </button>

        </div>
    ))}

    <button
        type="button"
        onClick={addIngredient}
        className="w-full border-2 border-dashed border-green-300 text-green-700 rounded-lg py-3 hover:bg-green-50"
    >
        + Agregar ingrediente
    </button>

</div>

<div className="space-y-3">

    <h3 className="font-semibold text-lg">
        Pasos de preparación
    </h3>

    {form.steps.map((step, index) => (
        <div
            key={step.id}
            className="flex flex-col sm:flex-row gap-3 items-start"
        >

            <div className="flex-1 w-full">

                <label htmlFor={`step-${step.id}`}>
                    Paso {index + 1}
                </label>

                <textarea
                    id={`step-${step.id}`}
                    value={step.text}
                    onChange={e => updateStep(
                        step.id,
                        e.target.value
                    )}
                    placeholder="Describe este paso..."
                    className={inputStyle}
                    rows="2"
                    required
                />

            </div>

            <button
                type="button"
                onClick={() => removeStep(step.id)}
                disabled={form.steps.length === 1}
                className="bg-red-50 text-red-700 px-4 py-3 rounded-lg sm:mt-7 disabled:opacity-40"
            >
                Eliminar
            </button>

        </div>
    ))}

    <button
        type="button"
        onClick={addStep}
        className="w-full border-2 border-dashed border-green-300 text-green-700 rounded-lg py-3 hover:bg-green-50"
    >
        + Agregar paso
    </button>

</div>


            <h2 className="text-2xl font-bold text-green-900 border-t pt-6">
                Información del autor
            </h2>

            <div>
                <label htmlFor="authorName">Nombre</label>
                <input
                    id="authorName"
                    name="authorName"
                    type="text"
                    value={form.authorName}
                    onChange={handleChange}
                    className={inputStyle}
                    required
                />
            </div>

            <div>
                <label htmlFor="authorEmail">Correo electrónico</label>
                <input
                    id="authorEmail"
                    name="authorEmail"
                    type="email"
                    value={form.authorEmail}
                    onChange={handleChange}
                    className={inputStyle}
                    required
                />
            </div>

            <div>
                <label htmlFor="authorBio">Biografía (opcional)</label>
                <textarea
                    id="authorBio"
                    name="authorBio"
                    value={form.authorBio}
                    onChange={handleChange}
                    className={inputStyle}
                    rows="3"
                />
            </div>

        {error && (
            <p
                role="alert"
                className="bg-red-50 text-red-700 p-4 rounded-lg"
            >
                {error}
            </p>
        )}

        <button
            type="submit"
            disabled={submitting}
            className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {submitting ? "Guardando receta..." : submitLabel}
        </button>

        </form>
    )
}

export default RecipeForm
