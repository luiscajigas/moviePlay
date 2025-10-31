import { Movie, MovieDetails } from '../types/movie';

// Datos de prueba mientras conseguimos la API
const mockMovies: Movie[] = [
  {
    id: 1,
    title: "Inception",
    original_title: "Inception",
    overview: "Un ladrón que roba secretos corporativos a través del uso de la tecnología de compartir sueños.",
    poster_path: "/inception.jpg",
    backdrop_path: "/inception-backdrop.jpg",
    release_date: "2010-07-16",
    vote_average: 8.8,
    genre_ids: [28, 878, 53],
    popularity: 98.5
  },
  {
    id: 2,
    title: "The Dark Knight",
    original_title: "The Dark Knight",
    overview: "Batman debe aceptar una de las pruebas psicológicas y físicas más grandes para luchar contra la injusticia.",
    poster_path: "/dark-knight.jpg",
    backdrop_path: "/dark-knight-backdrop.jpg",
    release_date: "2008-07-18",
    vote_average: 9.0,
    genre_ids: [28, 80, 18],
    popularity: 95.2
  },
  {
    id: 3,
    title: "Interstellar",
    original_title: "Interstellar",
    overview: "Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento por garantizar la supervivencia de la humanidad.",
    poster_path: "/interstellar.jpg",
    backdrop_path: "/interstellar-backdrop.jpg",
    release_date: "2014-11-07",
    vote_average: 8.6,
    genre_ids: [878, 18, 12],
    popularity: 92.8
  },
  {
    id: 4,
    title: "Parasite",
    original_title: "기생충",
    overview: "Toda la familia de Ki-taek está desempleada. Un día, su hijo consigue un trabajo como tutor en la casa de los Park.",
    poster_path: "/parasite.jpg",
    backdrop_path: "/parasite-backdrop.jpg",
    release_date: "2019-05-30",
    vote_average: 8.5,
    genre_ids: [35, 18, 53],
    popularity: 88.9
  },
  {
    id: 5,
    title: "The Shawshank Redemption",
    original_title: "The Shawshank Redemption",
    overview: "Dos hombres encarcelados se unen a lo largo de varios años, encontrando consuelo y eventual redención.",
    poster_path: "/shawshank.jpg",
    backdrop_path: "/shawshank-backdrop.jpg",
    release_date: "1994-09-23",
    vote_average: 9.3,
    genre_ids: [18, 80],
    popularity: 96.5
  },
  {
    id: 6,
    title: "Pulp Fiction",
    original_title: "Pulp Fiction",
    overview: "Las vidas de dos sicarios, un boxeador y un gángster se entrelazan en cuatro historias de violencia y redención.",
    poster_path: "/pulp.jpg",
    backdrop_path: "/pulp-backdrop.jpg",
    release_date: "1994-10-14",
    vote_average: 8.9,
    genre_ids: [80, 18],
    popularity: 91.3
  }
];

// Placeholder para imágenes mientras no tengamos API
const PLACEHOLDER_IMAGE = "https://via.placeholder.com/500x750/1a1a1a/ffffff?text=";

export const tmdb = {
  getTrending: async (): Promise<{ results: Movie[] }> => {
    // Simular delay de API
    await new Promise(resolve => setTimeout(resolve, 500));
    return { results: mockMovies };
  },
  
  getPopular: async (): Promise<{ results: Movie[] }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { results: [...mockMovies].reverse() };
  },
  
  getTopRated: async (): Promise<{ results: Movie[] }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { results: [...mockMovies].sort((a, b) => b.vote_average - a.vote_average) };
  },
  
  searchMovies: async (query: string): Promise<{ results: Movie[] }> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const filtered = mockMovies.filter(movie => 
      movie.title.toLowerCase().includes(query.toLowerCase())
    );
    return { results: filtered };
  },
  
  getMovieDetails: async (id: number): Promise<MovieDetails> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const movie = mockMovies.find(m => m.id === id) || mockMovies[0];
    return {
      ...movie,
      runtime: 148,
      genres: [
        { id: 1, name: 'Acción' },
        { id: 2, name: 'Ciencia Ficción' }
      ],
      videos: {
        results: [
          {
            id: '1',
            key: 'dQw4w9WgXcQ', // Video de ejemplo
            name: 'Trailer Oficial',
            site: 'YouTube',
            type: 'Trailer'
          }
        ]
      }
    };
  },
  
  getImageUrl: (path: string, size: string = 'w500'): string => {
    // Usar placeholder mientras no tengamos API
    const movieName = path.replace(/[\/\.]/g, '');
    return `${PLACEHOLDER_IMAGE}${movieName}`;
  }
};