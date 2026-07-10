import MovieCard from '../components/MovieCard';
import {useState, useEffect} from 'react';
import {searchMovies, getPopularMovies} from '../services/api';
function Home(){
    const [searchQuery, setSearchQuery] = useState("");
    // const[statename, fxnToUpdateState] = useState(initialValue)
    // based on state, react will re-render the component and update the UI
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchPopularMovies = async () => {
        try{
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            }catch(error){
                console.log(error);
                setError("Failed to load movies...")}
            finally{setLoading(false)}
            }
            fetchPopularMovies();
    },[]);
    
    const handleSearch = (event) => {
       event.preventDefault();
       if (!searchQuery.trim()) return;

       const fetchSearchResults = async () => {
        try {
            setLoading(true);
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults ?? []);
            setError(null);
        } catch (error) {
            console.log(error);
            setError("Failed to search movies...");
        } finally {
            setLoading(false);
        }
       };

       fetchSearchResults();
    };
    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input type="text" placeholder="Search for a movie..." className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                />  
                <button type="submit" className="search-button">Search</button>
            </form>
            {error && <div className="error-message">{error}</div>}
            {loading ?(<div className="loading">Loading...</div>):(
        <div className="movies-grid">
            {movies.map(movie => ( 
            //    movie.title.toLowerCase().startsWith(searchQuery)&&( not using as will use API to fetch data)
            <MovieCard movie={movie} key={movie} />
                ))}
                </div>
            )}
        </div>
    );
}
export default Home;
// .map fxn will iterate over the movies array and for each movie object, it will create a MovieCard component and pass the movie object as a prop to it. The key prop is used to uniquely identify each MovieCard component in the list.