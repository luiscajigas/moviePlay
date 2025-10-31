'use client';
import Image from 'next/image';
import { Movie } from '../types/movie';
import { tmdb } from '../lib/tmdb';
import { Star, Plus } from 'lucide-react';

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
  onAddToList: () => void;
}

export default function MovieCard({ movie, onClick, onAddToList }: MovieCardProps) {
  return (
    <div className="group relative cursor-pointer transition-transform hover:scale-105">
      <div onClick={onClick} className="relative aspect-[2/3] overflow-hidden rounded-lg">
        <Image
          src={tmdb.getImageUrl(movie.poster_path)}
          alt={movie.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, 20vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-0 p-4 w-full">
            <h3 className="text-white font-bold text-sm mb-1">{movie.title}</h3>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-white text-xs">{movie.vote_average.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onAddToList();
        }}
        className="absolute top-2 right-2 bg-black/70 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black"
      >
        <Plus className="w-4 h-4 text-white" />
      </button>
    </div>
  );
}