import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import { lazy, Suspense } from 'react'

const Home = lazy(() => import('./pages/Home'))
const Movies = lazy(() => import('./pages/Movies'))
const Series = lazy(() => import('./pages/Series'))
const Favorites = lazy(() => import('./pages/Favorites'))
const MovieDetails = lazy(() => import('./pages/MovieDetails'))
const SeriesDetails = lazy(() => import('./pages/SeriesDetails'))
const NotFound = lazy(() => import('./pages/NotFound'))

import { FavoritesProvider } from './hooks/useFavorites'

function App() {
  return (
    <BrowserRouter>

      <FavoritesProvider>
        
        <div className="flex min-h-screen flex-col">

          <Navbar />

            <div className="flex-1">

              <Suspense
                fallback={
                  <div className="flex min-h-[60vh] flex-col items-center justify-center">
                    <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-violet-500 border-t-transparent" />

                    <p className="text-gray-400">
                      Зареждане на страницата...
                    </p>
                  </div>
                }
              >
                <Routes>

                  <Route path="/" element={<Home />} />

                  <Route path="/movies" element={<Movies />} />

                  <Route path="/series" element={<Series />} />

                  <Route path="/movies/:id" element={<MovieDetails />} />

                  <Route path="/series/:id" element={<SeriesDetails />} />

                  <Route path="/favorites" element={<Favorites />} />

                  <Route path="*" element={<NotFound />} />

                </Routes>

              </Suspense>

            </div>

          <Footer />

        </div>
      
      </FavoritesProvider>
    
    </BrowserRouter>
  )
}

export default App