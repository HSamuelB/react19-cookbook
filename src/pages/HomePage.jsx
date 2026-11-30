import { Link } from 'react-router'
import Hero from '../components/Hero'
import Card from '../components/Card'
import RecipeListing from '../components/RecipeListing'

function HomePage() {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 px-4 sm:px-8 py-6 sm:py-10">
        <div className="max-w-7xl mx-auto space-y-8">
            <Hero />


        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Card bg='bg-green-100'>
                <h2 className="text-2xl font-bold text-slate-900">Para cocineros</h2>
                <p className="text-slate-600 leading-relaxed">Comparte tus mejores recetas</p>
                <Link to="/add-recipe" className='inline-block mt-auto bg-green-700 hover:bg-green-800 text-white font-semibold px-5 py-3 rounded-xl transition-colors'>Publicar receta</Link>
            </Card>
            <Card>
                <h2 className="text-2xl font-bold text-slate-900">Para curiosos</h2>
                <p className="text-slate-600 leading-relaxed">Descubre nuevas ideas</p>
                <Link to="/recipes" className='inline-block mt-auto bg-green-700 hover:bg-green-800 text-white font-semibold px-5 py-3 rounded-xl transition-colors'>Explorar recetas</Link>
            </Card>
        </section>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Recetas recientes
        </h2>

        <RecipeListing isHome={true} />

        <Link to="/recipes" className='block w-fit mx-auto border border-green-700 text-green-800 hover:bg-green-50 font-semibold px-6 py-3 rounded-xl transition-colors'>
            Ver todas las recetas
        </Link>
        </div>
        </main>
    )
}

export default HomePage