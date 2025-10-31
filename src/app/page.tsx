'use client';
import { useEffect, useState } from 'react';
import { Movie } from './types/movie';
import { tmdb } from './lib/tmdb';
import MovieRow from './components/MovieRow';
import MovieModal from './components/MovieModal';
import { Search } from 'lucide-react';

export default function Home() {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [popular, setPopular] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Movie[]>([]);

  useEffect(() => {
    tmdb.getTrending().then(data => setTrending(data.results));
    tmdb.getPopular().then(data => setPopular(data.results));
    tmdb.getTopRated().then(data => setTopRated(data.results));
  }, []);

  useEffect(() => {
    if (searchQuery) {
      tmdb.searchMovies(searchQuery).then(data => setSearchResults(data.results));
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie.id);
  };

  const handleAddToList = (movie: Movie) => {
    // Este se maneja en el modal
    setSelectedMovie(movie.id);
  };

  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <header className="fixed top-0 w-full z-40 bg-gradient-to-b from-black to-transparent p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <h1 className="text-red-600 text-4xl font-bold">NETFLIX</h1>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar películas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-black border border-gray-700 text-white pl-10 pr-4 py-2 rounded focus:outline-none focus:border-white"
            />
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      {trending[0] && (
        <div className="relative h-[70vh] mb-8">
          <img
            src={tmdb.getImageUrl(trending[0].backdrop_path, 'original')}
            alt={trending[0].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent">
            <div className="absolute bottom-20 left-4 md:left-12 max-w-xl">
              <h2 className="text-white text-5xl font-bold mb-4">{trending[0].title}</h2>
              <p className="text-white text-lg mb-6">{trending[0].overview}</p>
              <button
                onClick={() => handleMovieClick(trending[0])}
                className="bg-white text-black px-8 py-3 rounded font-bold text-lg hover:bg-gray-200"
              >
                Más información
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Movie Rows */}
      <div className="pt-20">
        {searchResults.length > 0 ? (
          <MovieRow
            title="Resultados de búsqueda"
            movies={searchResults}
            onMovieClick={handleMovieClick}
            onAddToList={handleAddToList}
          />
        ) : (
          <>
            <MovieRow
              title="Tendencias"
              movies={trending}
              onMovieClick={handleMovieClick}
              onAddToList={handleAddToList}
            />
            <MovieRow
              title="Populares"
              movies={popular}
              onMovieClick={handleMovieClick}
              onAddToList={handleAddToList}
            />
            <MovieRow
              title="Mejor Valoradas"
              movies={topRated}
              onMovieClick={handleMovieClick}
              onAddToList={handleAddToList}
            />
          </>
        )}
      </div>

      {/* Modal */}
      {selectedMovie && (
        <MovieModal
          movieId={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </main>
  );
}