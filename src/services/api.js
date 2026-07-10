const API_KEY =  import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL= "https://www.omdbapi.com/";

const normalizeMovies = (movies = []) =>
    movies.map((movie) => ({
        id: movie.imdbID,
        title: movie.Title,
        poster_path: movie.Poster === "N/A" ? "" : movie.Poster,
        genre: movie.Type,
        release_date: movie.Year,
    }));

export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=star`);
    const data = await response.json();
    return normalizeMovies(data.Search);
};

export const searchMovies = async (query) => {
    const response = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
    );

    const data = await response.json();
    // console.log(data);   

    return normalizeMovies(data.Search || []);
};