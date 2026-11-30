import { Link } from "react-router"

const NotFoundPage = () => {
  return (
    <main className="min-h-[80vh] bg-slate-50 flex flex-col items-center justify-center text-center gap-4 px-6 py-16">
    <h1 className="text-7xl sm:text-9xl font-extrabold text-green-700 tracking-tight">404</h1>
    <h6 className="text-2xl sm:text-3xl font-bold text-slate-900">Página no encontrada</h6>
    <p className="text-slate-600">La página que buscas no existe</p>
    <Link to="/" className="mt-4 bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
      Volver al Inicio
    </Link>
    </main>
  )
}

export default NotFoundPage