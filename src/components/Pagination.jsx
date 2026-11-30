import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

function Pagination({ page, totalPages, onPageChange }) {

    if (totalPages <= 1) return null

    const buttonStyle = "flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 hover:bg-green-50 disabled:opacity-40 disabled:cursor-not-allowed"

    return (
        <nav
            aria-label="Paginación de recetas"
            className="flex flex-wrap justify-center items-center gap-4 mt-10"
        >

            <button
                type="button"
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
                className={buttonStyle}
            >
                <FaChevronLeft />
                Anterior
            </button>

            <span className="text-sm font-medium text-gray-600">
                Página {page} de {totalPages}
            </span>

            <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => onPageChange(page + 1)}
                className={buttonStyle}
            >
                Siguiente
                <FaChevronRight />
            </button>

        </nav>
    )
}

export default Pagination