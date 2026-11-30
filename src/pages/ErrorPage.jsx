import { useRouteError, Link } from 'react-router'

function ErrorPage() {

    const error = useRouteError()

    return (
        <section className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center">

            <h1 className="text-6xl font-bold text-green-800 mb-4">
                ¡Ups!
            </h1>

            <h2 className="text-2xl font-semibold mb-3">
                Ha ocurrido un error
            </h2>

            <p className="text-gray-600 mb-6">
                {error?.message || "No se pudo cargar la página"}
            </p>

            <Link
                to="/recipes"
                className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl"
            >
                Volver a las recetas
            </Link>

        </section>
    )
}

export default ErrorPage