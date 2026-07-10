import "../css/MovieCard.css"
import {useMovieContext} from "../contexts/MovieContext";
function MovieCard({movie}){
  const {addToFavorites, removeFromFavorites, isFavorite} = useMovieContext(); // fxn to add, remove and check if a movie is in favorites and update the state accordingly. useContext hook is used to access the context value provided by the MovieProvider component.
 
  const favorite = isFavorite(movie); // check if the movie is in favorites or not
    function onFavoriteClick(e){
        e.preventDefault();
        if(favorite){
            removeFromFavorites(movie);
        }else{
            addToFavorites(movie);
        }
}
return(
<div className="movie-card">
  <div className="movie-poster">
    <img src={movie.poster_path} alt={movie.title} />
    <div className="movie-overlay">
       <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>💖</button>
    </div>
  </div>
  <div className="movie-info">
    <h3 className="movie-title">{movie.title}</h3>
    <p>{movie.genre}</p>
    <p>{movie.release_date}</p>
  </div>    
</div>
)
}
export default MovieCard