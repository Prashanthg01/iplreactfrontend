import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
});

export const getMatchesPerYear = () => API.get('/matchesperyear/');
export const getTeamWinsByYear = () => API.get('/teamwinsbyyear/');
export const getExtraRunsForYear = (year) => API.get(`/extrarunsperteam/${year}/`);
export const getTopEconomical = (year, top=10) => API.get(`/topeconomicalbowlers/${year}/?top=${top}`);
export const getMatchesPlayedVsWon = (year) => API.get(`/matchesplayedvswon/${year}/`);
