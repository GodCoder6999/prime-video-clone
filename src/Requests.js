// src/Requests.js
const API_KEY = "09ca3ca71692ba80b848d268502d24ed"; // PASTE YOUR KEY HERE

// Common filter for Prime Video content in India
const PRIME_FILTER = `&with_watch_providers=119&watch_region=IN`;

const requests = {
    fetchTrending: `/trending/all/week?api_key=${API_KEY}&language=en-US${PRIME_FILTER}`,
    fetchTopRated: `/movie/top_rated?api_key=${API_KEY}&language=en-US${PRIME_FILTER}`,
    fetchAction: `/discover/movie?api_key=${API_KEY}&with_genres=28${PRIME_FILTER}`,
    fetchComedy: `/discover/movie?api_key=${API_KEY}&with_genres=35${PRIME_FILTER}`,
    fetchHorror: `/discover/movie?api_key=${API_KEY}&with_genres=27${PRIME_FILTER}`,
    fetchRomance: `/discover/movie?api_key=${API_KEY}&with_genres=10749${PRIME_FILTER}`,
    fetchMystery: `/discover/movie?api_key=${API_KEY}&with_genres=9648${PRIME_FILTER}`,
    fetchSciFi: `/discover/movie?api_key=${API_KEY}&with_genres=878${PRIME_FILTER}`,
    fetchWestern: `/discover/movie?api_key=${API_KEY}&with_genres=37${PRIME_FILTER}`,
    fetchAnimation: `/discover/movie?api_key=${API_KEY}&with_genres=16${PRIME_FILTER}`,
    fetchThriller: `/discover/movie?api_key=${API_KEY}&with_genres=53${PRIME_FILTER}`,
    fetchDrama: `/discover/movie?api_key=${API_KEY}&with_genres=18${PRIME_FILTER}`,
    fetchDocumentary: `/discover/movie?api_key=${API_KEY}&with_genres=99${PRIME_FILTER}`,
};

export default requests;