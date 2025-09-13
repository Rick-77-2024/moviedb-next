
import { baseUrl, API_KEY } from "../constants/constants";
import axios from "axios";

export const searchMovies = async (query: string) => {
    const url = `${baseUrl}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
    const response = await axios.get(url);
    return response.data;
};

export const apiFetch  = async <T,> (endpoint:string, params?:{ [key: string]: string | string[] |number| undefined; }):Promise<T> => {
    const query = new URLSearchParams();

    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined) {
                query.set(key, String(value));
            }
        });
    }

    query.set('api_key', API_KEY);

    const url = `${baseUrl}${endpoint}?${query.toString()}`;
    return await fetch(url, {
        next: { revalidate: 3600 }
    })
        .then(response => response.json())
}
