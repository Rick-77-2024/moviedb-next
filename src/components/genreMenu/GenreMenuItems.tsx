
"use client";
import {MoviesService} from "@/services/MoviesService";
import GenreBadge from "@/components/genreBadge/GenreBadge";
import { Suspense } from "react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {useEffect, useState} from "react";
import './GenresList.css'

function GenreList() {
    const [genres, setGenres] = useState<{id: number, name: string}[]>([]);
    const searchParams = useSearchParams();
    const selectedGenreId = Number(searchParams.get("with_genres"));

    useEffect(() => {
        MoviesService.getGenres().then(({genres}) => setGenres(genres));
    }, []);

    return (
        <div className={"genresList"}>
            <Link href="/movies?page=1">
                <GenreBadge isActive={!selectedGenreId} name="All"/>
            </Link>
            {genres.map((genre) => (
                <Link key={genre.id} href={`/movies?page=1&with_genres=${genre.id}`}>
                    <GenreBadge isActive={selectedGenreId === genre.id} name={genre.name}/>
                </Link>
            ))}
        </div>
    );
};


const GenreListWithSuspense = () => (
    <Suspense fallback={null}>
        <GenreList />
    </Suspense>
);

export default GenreListWithSuspense;
