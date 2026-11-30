import { NavLink } from 'react-router'

function Navbar() {
  return (
    <nav className="bg-green-950 text-white px-5 sm:px-10 py-4 text-sm sm:text-base font-semibold flex flex-wrap items-center gap-3 shadow-sm sticky top-0 z-20">

        <NavLink to="/" className={({isActive}) => 
        isActive ? "bg-green-700 text-white px-4 py-2 rounded-lg" : "text-green-100 hover:bg-green-800 px-4 py-2 rounded-lg transition-colors"}>
          Inicio
        </NavLink>

        <NavLink to="/recipes" className={({isActive}) => 
        isActive ? "bg-green-700 text-white px-4 py-2 rounded-lg" : "text-green-100 hover:bg-green-800 px-4 py-2 rounded-lg transition-colors"}>
         Recetas
        </NavLink>

        <NavLink to="/favorites" className={({isActive}) => 
        isActive ? "bg-green-700 text-white px-4 py-2 rounded-lg" : "text-green-100 hover:bg-green-800 px-4 py-2 rounded-lg transition-colors"}>
         Favoritos
        </NavLink>
      
      
    </nav>
  )
}

export default Navbar