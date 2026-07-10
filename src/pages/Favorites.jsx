import "../css/Favorites.css"
import {useMovieContext} from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";
function Favorites() {
    const {favorites} = useMovieContext(); // access the favorites state from the context using the useMovieContext hook.
    if(favorites.length>0){
        return(
            <div className="favorites-container">
                <h2>Your Favorite Movies</h2>
                <div className="favorites-grid">
                    {favorites.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            </div>
        )
    }
    return(
        
        <div className="favorites-empty">
            <h2>No favorite movies yet</h2>
            <p>Please add some movies to your favorites list by clicking the heart icon on the movie cards.</p>
        </div>
    )
}
export default Favorites