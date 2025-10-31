'use client';
import { useEffect, useState } from 'react';
import { MovieDetails } from '../types/movie';
import { tmdb } from '../lib/tmdb';
import { X, Play, Plus, Check } from 'lucide-react';
import YouTube from 'react-youtube';
import { listManager } from '../lib/storage';

interface MovieModalProps {
  movieId: number;
  onClose: () => void;
}

export default function MovieModal({ movieId, onClose }: MovieModalProps) {
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [lists, setLists] = useState(listManager.getLists());

  useEffect(() => {
    tmdb.getMovieDetails(movieId).then(setMovie);
  }, [movieId]);

  if (!movie) return null;

  const trailer = movie.videos.results.find(
    v => v.type === 'Trailer' && v.site === 'YouTube'
  );

  const toggleList = (listId: string) => {
    const list = lists.find(l => l.id === listId);
    if (list?.movies.includes(movieId)) {
      listManager.removeMovieFromList(listId, movieId);
    } else {
      listManager.addMovieToList(listId, movieId);
    }
    setLists(listManager.getLists());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="bg-zinc-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          {showTrailer && trailer ? (
            <YouTube
              videoId={trailer.key}
              className="aspect-video w-full"
              opts={{ width: '100%', height: '100%' }}
            />
          ) : (
            <div className="relative aspect-video">
              <img
                src={tmdb.getImageUrl(movie.backdrop_path, 'original')}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
            </div>
          )}
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 p-2 rounded-full hover:bg-black"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="p-6">
          <h1 className="text-white text-3xl font-bold mb-4">{movie.title}</h1>
          
          <div className="flex gap-4 mb-4">
            {trailer && (
              <button
                onClick={() => setShowTrailer(!showTrailer)}
                className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded font-bold hover:bg-gray-200"
              >
                <Play className="w-5 h-5" />
                {showTrailer ? 'Ocultar' : 'Ver'} Trailer
              </button>
            )}
            
            {lists.map(list => (
              <button
                key={list.id}
                onClick={() => toggleList(list.id)}
                className="flex items-center gap-2 bg-zinc-800 text-white px-4 py-2 rounded hover:bg-zinc-700"
              >
                {list.movies.includes(movieId) ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Plus className="w-5 h-5" />
                )}
                {list.name}
              </button>
            ))}
          </div>

          <div className="text-gray-400 mb-4">
            <span className="text-green-400 font-bold">{(movie.vote_average * 10).toFixed(0)}% Match</span>
            <span className="ml-4">{new Date(movie.release_date).getFullYear()}</span>
            <span className="ml-4">{movie.runtime} min</span>
          </div>

          <p className="text-white mb-4">{movie.overview}</p>

          <div className="text-gray-400">
            <span className="text-gray-500">Géneros: </span>
            {movie.genres.map(g => g.name).join(', ')}
          </div>
        </div>
      </div>
    </div>
  );
}