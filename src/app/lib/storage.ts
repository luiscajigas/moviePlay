import { UserList } from '../types/movie';

const LISTS_KEY = 'user_movie_lists';

export const listManager = {
  getLists: (): UserList[] => {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(LISTS_KEY);
    return stored ? JSON.parse(stored) : [
      { id: 'favorites', name: 'Favoritos', movies: [] },
      { id: 'watch-later', name: 'Ver después', movies: [] }
    ];
  },
  
  saveLists: (lists: UserList[]) => {
    localStorage.setItem(LISTS_KEY, JSON.stringify(lists));
  },
  
  addMovieToList: (listId: string, movieId: number) => {
    const lists = listManager.getLists();
    const list = lists.find(l => l.id === listId);
    if (list && !list.movies.includes(movieId)) {
      list.movies.push(movieId);
      listManager.saveLists(lists);
    }
  },
  
  removeMovieFromList: (listId: string, movieId: number) => {
    const lists = listManager.getLists();
    const list = lists.find(l => l.id === listId);
    if (list) {
      list.movies = list.movies.filter(id => id !== movieId);
      listManager.saveLists(lists);
    }
  },
  
  createList: (name: string) => {
    const lists = listManager.getLists();
    const newList: UserList = {
      id: Date.now().toString(),
      name,
      movies: []
    };
    lists.push(newList);
    listManager.saveLists(lists);
    return newList;
  }
};