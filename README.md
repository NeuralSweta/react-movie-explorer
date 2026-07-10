# 🎬 React Movie Explorer

A responsive movie browsing application built using **React** and **Vite**. Users can search for movies using the **OMDb API**, browse popular movies, and save their favorite movies with persistent local storage.

---

## ✨ Features

- 🔍 Search movies by title
- 🎬 Browse popular movies on the home page
- 🖼️ Display movie posters, titles, release year, and movie type
- ❤️ Add or remove movies from Favorites
- 💾 Favorites are saved in Local Storage
- ⚡ Fast performance with React + Vite
- 📱 Responsive user interface
- ⏳ Loading state while fetching data
- ❌ Error handling for failed API requests
- 🌐 OMDb API integration
- 🧩 Global state management using React Context API

---

## 🛠️ Tech Stack

- React.js
- Vite
- JavaScript (ES6+)
- CSS3
- React Context API
- OMDb API
- Local Storage

---

## 📁 Project Structure

```text
src/
│
├── components/
│   ├── MovieCard.jsx
│   └── Navbar.jsx
│
├── contexts/
│   └── MovieContext.jsx
│
├── pages/
│   ├── Home.jsx
│   └── Favorites.jsx
│
├── services/
│   └── api.js
│
├── css/
│   ├── App.css
│   ├── Favorites.css
│   ├── Home.css
│   ├── index.css
│   ├── MovieCard.css
│   └── Navbar.css
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🚀 Installation

### Clone the repository

```bash
git clone https://github.com/your-github-username/react-movie-explorer.git
```

### Navigate to the project

```bash
cd react-movie-explorer
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

Create a `.env` file in the root directory and add your OMDb API key.

```env
VITE_OMDB_API_KEY=YOUR_OMDB_API_KEY
```

Get your free API key from:

https://www.omdbapi.com/apikey.aspx

### Start the development server

```bash
npm run dev
```

Open your browser at:

```
http://localhost:5173
```

---

## 🔑 Environment Variables

The application uses Vite environment variables.

Example:

```env
VITE_OMDB_API_KEY=YOUR_OMDB_API_KEY
```

Access the key in your code using:

```javascript
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
```

---

## 📄 Environment Example

A sample environment file is included:

```text
.env.example
```

Contents:

```env
VITE_OMDB_API_KEY=YOUR_OMDB_API_KEY
```

---

## 🧠 React Concepts Used

- Functional Components
- JSX
- Props
- useState
- useEffect
- Context API
- Custom Hooks
- Event Handling
- Conditional Rendering
- List Rendering
- Async/Await
- Fetch API
- Local Storage

---

## 📱 Pages

### 🏠 Home

- Displays popular movies
- Search movies by title
- Add movies to Favorites

### ❤️ Favorites

- Displays saved favorite movies
- Remove movies from Favorites
- Persistent storage using Local Storage

---


## 🔮 Future Enhancements

- ⭐ IMDb ratings
- 🎬 Movie details page
- 🎥 Trailer integration
- 🎭 Genre filtering
- 📅 Release year filtering
- 🌙 Dark mode
- 🔥 Trending movies
- 🔎 Search suggestions
- 📄 Pagination
- 👤 User authentication
- ☁️ Cloud synchronization
- 🎨 Framer Motion animations

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push the branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 👩‍💻 Author

**Sweta Jha**

- B.Tech Computer Science & Engineering
- React Developer
- Java Developer

GitHub: https://github.com/NeuralSweta

---

⭐ If you found this project helpful, please consider giving it a ⭐ on GitHub.