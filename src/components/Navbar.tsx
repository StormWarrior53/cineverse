import { NavLink } from 'react-router-dom'

import MovieOutlinedIcon from '@mui/icons-material/MovieOutlined'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined'
import LocalMoviesOutlinedIcon from '@mui/icons-material/LocalMoviesOutlined'
import TvOutlinedIcon from '@mui/icons-material/TvOutlined'

import { useFavorites } from '../hooks/useFavorites'

const Navbar = () => {
  const { favorites } = useFavorites()

  const links = [
    {
      name: 'Начало',
      path: '/',
      icon: <HomeOutlinedIcon fontSize="small" />,
    },
    {
      name: 'Филми',
      path: '/movies',
      icon: <LocalMoviesOutlinedIcon fontSize="small" />,
    },
    {
      name: 'Сериали',
      path: '/series',
      icon: <TvOutlinedIcon fontSize="small" />,
    },
    {
      name: 'Любими',
      path: '/favorites',
      icon: <FavoriteBorderIcon fontSize="small" />,
    },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090b13]/95 backdrop-blur-md">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        {/* Logo */}

        <NavLink to="/" className="group flex items-center gap-2">

          <MovieOutlinedIcon
            sx={{
              color: '#a78bfa',
              fontSize: 34,
              transition: 'transform 0.3s',
              '.group:hover &': {
                transform: 'rotate(-8deg) scale(1.1)',
              },
            }}
          />

          <span className="text-xl font-bold tracking-wide">
            Cine<span className="text-violet-400">Verse</span>
          </span>

        </NavLink>

        {/* Desktop Navigation */}

        <div className="hidden items-center gap-2 md:flex">

          {links.map((link) => (

            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-violet-600/20 font-semibold text-violet-300'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >

              {link.icon}

              {link.name}

              {link.path === '/favorites' && favorites.length > 0 && (
                <span className="rounded-full bg-violet-600 px-2 py-0.5 text-xs text-white">
                  {favorites.length}
                </span>
              )}

            </NavLink>

          ))}

        </div>

        {/* Mobile Navigation */}

        <div className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-4 border-t border-white/10 bg-[#090b13]/95 px-2 py-2 backdrop-blur-lg md:hidden">

          {links.map((link) => (

            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `relative flex flex-col items-center gap-1 rounded-xl py-2 text-xs transition ${
                  isActive
                    ? 'font-semibold text-violet-400'
                    : 'text-gray-500 hover:text-white'
                }`
              }
            >

              {link.icon}

              <span>{link.name}</span>

              {link.path === '/favorites' && favorites.length > 0 && (
                <span className="absolute right-4 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] text-white">
                  {favorites.length}
                </span>
              )}

            </NavLink>

          ))}

        </div>

      </nav>

    </header>
  )
}

export default Navbar