
import {IBaseResponseModel} from "@/models/IBaseResponseModel";
import {IBaseGenres} from "@/models/IBaseGenres";
import {IMovieModel} from "@/models/IMovieModel";
import {IBaseVideo} from "@/models/IVideo";
import {apiFetch} from "@/services/api.service";
import { baseUrl, API_KEY } from "../constants/constants";
import axios from "axios";

export const searchMovies = async (query: string) => {
  const url = `${baseUrl}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
  const response = await axios.get(url);
  return response.data;
};

export const MoviesService = {
    getAllMovies: (page: number, with_genres?: number): Promise<IBaseResponseModel> => {
        return apiFetch("/discover/movie", {page, with_genres})
    },
    getGenres: (): Promise<IBaseGenres> => {
        return apiFetch('/genre/movie/list')
    },
    getMovieById: (id: string): Promise<IMovieModel> => {
        return apiFetch(`/movie/${id}`)
    },
    getMovieVideo: (id: string): Promise<IBaseVideo> => {
        return apiFetch(`/movie/${id}/videos`)
    },
    searchMovie: (page: number, query: string | undefined): Promise<IBaseResponseModel> => {
    return apiFetch(`/search/movie`, {page, query})
}
}
