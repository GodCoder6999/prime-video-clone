import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Search, User, ChevronRight, Play, Plus, Info, Check } from 'lucide-react';
import requests from './Requests';

const base_url = "https://image.tmdb.org/t/p/original/";

// Create Axios instance
const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

// --- NAVBAR COMPONENT ---
const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-[#0F171E] bg-opacity-95 text-white flex items-center justify-between px-6 py-3 shadow-xl transition-all duration-300">
    <div className="flex items-center gap-8">
      <div className="font-bold text-xl tracking-tight flex flex-col leading-none cursor-pointer">
        <span className="text-white text-lg">prime video</span>
      </div>
      <div className="hidden md:flex gap-6 text-gray-300 font-medium text-sm">
        <a href="#" className="text-white font-bold hover:text-white transition">Home</a>
        <a href="#" className="hover:text-white transition border-b-2 border-transparent hover:border-white pb-1">Store</a>
        <a href="#" className="hover:text-white transition border-b-2 border-transparent hover:border-white pb-1">Live TV</a>
        <a href="#" className="hover:text-white transition border-b-2 border-transparent hover:border-white pb-1">Categories</a>
      </div>
    </div>
    <div className="flex items-center gap-6 text-gray-400">
      <Search className="w-5 h-5 cursor-pointer hover:text-white stroke-2" />
      <div className="flex items-center gap-1 cursor-pointer hover:text-white">
        <span className="text-sm font-bold text-gray-300">EN</span>
      </div>
      <User className="w-7 h-7 bg-gray-600 rounded-full p-1.5 cursor-pointer hover:bg-gray-500 text-gray-200" />
    </div>
  </nav>
);

// --- HERO COMPONENT ---
const Hero = () => {
  const [movie, setMovie] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const request = await instance.get(requests.fetchTrending);
      setMovie(
        request.data.results[
          Math.floor(Math.random() * request.data.results.length - 1)
        ]
      );
    }
    fetchData();
  }, []);

  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }

  return (
    <div className="relative w-full h-[85vh] text-white">
      <div className="absolute inset-0 w-full h-full">
        {movie?.backdrop_path && (
            <img 
            src={`${base_url}${movie?.backdrop_path}`} 
            alt={movie?.title} 
            className="w-full h-full object-cover"
            />
        )}
        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F171E] via-[#0F171E]/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0F171E] to-transparent"></div>
      </div>

      <div className="relative z-10 flex flex-col justify-center h-full px-12 max-w-2xl pt-20">
        <h3 className="text-[#00A8E1] font-bold text-sm mb-2 uppercase tracking-wide">
          #1 in India
        </h3>
        
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>

        <div className="flex items-center gap-3 text-sm font-semibold text-gray-300 mb-4">
            <span className="text-blue-400">Included with Prime</span>
            <span>•</span>
            <span>{movie?.release_date?.substring(0,4) || "2024"}</span>
            <span>•</span>
            <span className="border border-gray-500 px-1 rounded text-xs">U/A 13+</span>
        </div>

        <p className="text-lg text-gray-200 mb-8 font-medium leading-relaxed line-clamp-3">
          {truncate(movie?.overview, 180)}
        </p>

        <div className="flex items-center gap-4">
          <button className="bg-[#00A8E1] hover:bg-[#008ebb] text-white font-bold py-3.5 px-8 rounded-md flex items-center gap-2 transition text-lg shadow-lg">
            <Play fill="white" className="w-5 h-5" /> Play
          </button>
          <button className="bg-[#425265]/80 hover:bg-[#425265] backdrop-blur-sm text-white p-3.5 rounded-full transition">
            <Plus className="w-6 h-6" />
          </button>
          <button className="bg-[#425265]/80 hover:bg-[#425265] backdrop-blur-sm text-white p-3.5 rounded-full transition">
            <Info className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- ROW COMPONENT ---
const Row = ({ title, fetchUrl, isLargeRow }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const request = await instance.get(fetchUrl);
      setMovies(request.data.results);
      return request;
    }
    fetchData();
  }, [fetchUrl]);

  return (
    <div className="mb-6 px-8 group/row">
      <div className="flex items-end gap-3 mb-3 pl-1">
        <h2 className="text-[#00A8E1] text-xl font-bold cursor-pointer hover:underline transition-all">
            {title}
        </h2>
        <span className="text-[#79b8f3] text-xs font-bold flex items-center mb-1 cursor-pointer hover:text-white transition-colors">
            See more <ChevronRight className="w-3 h-3 ml-0.5" />
        </span>
      </div>
      
      <div className="relative">
        <div className="flex gap-4 overflow-x-scroll scrollbar-hide scroll-smooth py-6 pl-1 pr-10">
          {movies.map((movie) => (
             movie.backdrop_path && (
                <div key={movie.id} className={`relative flex-none ${isLargeRow ? "w-[200px]" : "w-[270px] md:w-[290px]"} aspect-video rounded-lg cursor-pointer transition-all duration-300 hover:scale-110 hover:z-50 hover:shadow-2xl group/card`}>
                    
                    <img 
                        src={`${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`} 
                        alt={movie.name}
                        className="w-full h-full object-cover rounded-md shadow-md"
                    />
                    
                    {/* The "Prime" Label Overlay */}
                    <div className="absolute top-0 left-0">
                        <div className="bg-[#00A8E1] w-fit px-2 py-1 rounded-br-lg rounded-tl-md shadow-md">
                            <span className="text-white text-[10px] font-extrabold tracking-widest uppercase">prime</span>
                        </div>
                    </div>

                    {/* Hover Info Overlay */}
                    <div className="absolute inset-0 bg-[#191e25] rounded-md opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3 border border-gray-700">
                        <div className="flex justify-between items-start">
                            <h4 className="text-white font-bold text-sm line-clamp-2">{movie?.title || movie?.name}</h4>
                        </div>
                        
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <button className="bg-white rounded-full p-1.5 hover:bg-gray-200">
                                    <Play fill="black" className="w-3 h-3 text-black" />
                                </button>
                                <button className="bg-gray-600/50 rounded-full p-1.5 hover:bg-gray-500 border-2 border-gray-400">
                                    <Plus className="w-3 h-3 text-white" />
                                </button>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[#00A8E1] text-[10px] font-bold">Included with Prime</span>
                            </div>
                        </div>
                    </div>
                </div>
             )
          ))}
        </div>
      </div>
    </div>
  );
};

// --- MAIN LAYOUT WITH INFINITE SCROLL ---
export default function PrimeClone() {
  // Initial rows
  const [rows, setRows] = useState([
    { title: "Continue Watching", url: requests.fetchTrending },
    { title: "Prime - Top Rated Movies", url: requests.fetchTopRated },
    { title: "Action and adventure movies", url: requests.fetchAction },
    { title: "Mystery and thriller movies", url: requests.fetchMystery },
  ]);

  // List of possible extra categories for infinite scroll
  const extraCategories = [
    { title: "Comedy movies", url: requests.fetchComedy },
    { title: "Scary movies", url: requests.fetchHorror },
    { title: "Romance movies", url: requests.fetchRomance },
    { title: "Sci-Fi movies", url: requests.fetchSciFi },
    { title: "Animation", url: requests.fetchAnimation },
    { title: "Documentaries", url: requests.fetchDocumentary },
    { title: "Drama", url: requests.fetchDrama },
    { title: "Westerns", url: requests.fetchWestern },
  ];

  // Function to add more rows
  const loadMoreRows = useCallback(() => {
    const randomCategory = extraCategories[Math.floor(Math.random() * extraCategories.length)];
    // Add a new row with a slightly randomized title to avoid duplicates looking weird
    setRows(prev => [...prev, { ...randomCategory, id: Date.now() }]);
  }, []);

  // Scroll Listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollTop + 1 >= document.documentElement.scrollHeight) {
        loadMoreRows();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMoreRows]);

  return (
    <div className="bg-[#0F171E] min-h-screen font-sans pb-10 overflow-x-hidden selection:bg-[#00A8E1] selection:text-white">
      <Navbar />
      <Hero />
      <div className="mt-[-150px] relative z-20 space-y-2 pb-10"> 
        {rows.map((row, index) => (
          <Row key={index} title={row.title} fetchUrl={row.url} />
        ))}
        {/* Loading Spinner at bottom */}
        <div className="w-full flex justify-center py-10 opacity-50">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
        </div>
      </div>
    </div>
  );
}