
import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="w-full flex justify-center px-5 pt-8 pb-3">
      <div className="w-full max-w-[650px] flex justify-center items-center gap-8 px-6 py-3 bg-[#171b35] border border-violet-400/20 rounded-lg shadow-lg">

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `px-8 py-2 rounded-md font-semibold transition-all ${
              isActive
                ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white"
                : "text-gray-300 hover:bg-white/10"
            }`
          }
        >
          🏠 Home
        </NavLink>

        <NavLink
          to="/pastes"
          className={({ isActive }) =>
            `px-8 py-2 rounded-md font-semibold transition-all ${
              isActive
                ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white"
                : "text-gray-300 hover:bg-white/10"
            }`
          }
        >
          📁 Pastes
        </NavLink>

      </div>
    </nav>
  )
}

export default Navbar
