
import { useState } from 'react'

function RecipeForm() {

    const [form, setForm] = useState({
        title: '',
        category: 'Desayuno',
        difficulty: 'Fácil',
        prepTime: '',
        servings: '',
        description: '',
        ingredients: '',
        steps: '',
        authorName: '',
        authorBio: '',
        authorEmail: ''
    })

    function handleChange(e) {

        const { name, value } = e.target

        setForm(previous => ({
            ...previous,
            [name]: value
        }))
    }

    function handleSubmit(e) {
        e.preventDefault()

        console.log(form)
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

            <div>
                <label htmlFor="ingredients">Ingredientes</label>

                <p className="text-sm text-gray-500">
                    Escribe un ingrediente por línea, separado de su cantidad por dos puntos.
                </p>

                <textarea
                    id="ingredients"
                    name="ingredients"
                    value={form.ingredients}
                    onChange={handleChange}
                    placeholder={'Harina: 200 g\nLeche: 1 taza'}
                    className={inputStyle}
                    rows="5"
                    required
                />
            </div>

            <div>
                <label htmlFor="steps">Pasos de preparación</label>

                <p className="text-sm text-gray-500">
                    Escribe un paso por línea.
                </p>

                <textarea
                    id="steps"
                    name="steps"
                    value={form.steps}
                    onChange={handleChange}
                    className={inputStyle}
                    rows="5"
                    required
                />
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

            <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-xl"
            >
                Publicar receta
            </button>

        </form>
    )
}

export default RecipeForm
