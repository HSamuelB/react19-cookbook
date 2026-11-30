
import { FaSearch, FaFilter } from 'react-icons/fa'

function RecipeFilters({
    search,
    setSearch,
    category,
    setCategory,
    difficulty,
    setDifficulty
}) {

    const inputStyle = "w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"

    function clearFilters() {
        setSearch('')
        setCategory('Todas')
        setDifficulty('Todas')
    }

    return (
        <section className="bg-white border border-gray-200 rounded-xl p-5 mb-8 shadow-sm">

            <h2 className="flex items-center gap-2 text-xl font-semibold text-green-900 mb-4">
                <FaFilter />
                Buscar y filtrar recetas
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <div>
                    <label htmlFor="search">
                        Buscar por título
                    </label>

                    <div className="relative mt-1">

                        <FaSearch className="absolute left-4 top-4 text-gray-400" />

                        <input
                            id="search"
                            type="search"
                            placeholder="Ej. Pizza"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className={`${inputStyle} pl-11`}
                        />

                    </div>
                </div>

                <div>
                    <label htmlFor="filterCategory">
                        Categoría
                    </label>

                    <select
                        id="filterCategory"
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                        className={`${inputStyle} mt-1`}
                    >
                        <option>Todas</option>
                        <option>Desayuno</option>
                        <option>Almuerzo</option>
                        <option>Cena</option>
                        <option>Postre</option>
                        <option>Bebida</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="filterDifficulty">
                        Dificultad
                    </label>

                    <select
                        id="filterDifficulty"
                        value={difficulty}
                        onChange={e => setDifficulty(e.target.value)}
                        className={`${inputStyle} mt-1`}
                    >
                        <option>Todas</option>
                        <option>Fácil</option>
                        <option>Media</option>
                        <option>Difícil</option>
                    </select>
                </div>

            </div>

            <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-green-700 hover:underline font-medium"
            >
                Limpiar filtros
            </button>

        </section>
    )
}

export default RecipeFilters
