//provide global state and helper fxn to fetch data from API
//It is like state manager for the entire app, so that we can access the state and helper fxn from any component in the app without having to pass them down as props through multiple levels of components.
import { createContext, useContext,useState, useEffect } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);
export const MovieProvider = ({ children }) => {
    //storing the list of favorite movies in local storage so that it persists across page reloads and browser sessions. converting the favorites array to a JSON string using JSON.stringify() before storing it in local storage, and when retrieving it, we parse the JSON string back into an array using JSON.parse().
    const [favorites, setFavorites] = useState([]);
    useEffect(() => {
        const storedFavorites = localStorage.getItem("favorites");
        if (storedFavorites) {
            setFavorites(JSON.parse(storedFavorites));
        }
    },[])
    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);
    //update when movie added to favorites or removed from favorites

    //3 main helper fxn to add, remove and check if a movie is in favorites
    const addToFavorites = (movie) => {
        setFavorites((prevFavorites) => [...prevFavorites, movie]);
    };

    const removeFromFavorites = (movie) => {
        setFavorites((prevFavorites) => prevFavorites.filter((fav) => fav.id !== movie.id));
    };

    const isFavorite = (movie) => {
        return favorites.some((fav) => fav.id === movie.id);
    };

    const value={  //object that contains the state and helper fxn that we want to provide to the components that are wrapped around the MovieProvider component.
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }
    return <MovieContext.Provider value={value}>
      {/* your state and functions  */}
        {children}
    </MovieContext.Provider>
} 
// provide state to any of the components that are wrapped around it, and any component that is wrapped around it can access the state and helper fxn provided by the context.