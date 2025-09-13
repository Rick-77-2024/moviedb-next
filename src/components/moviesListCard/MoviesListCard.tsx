
import {IMovieShortModel} from "@/models/IMovieModel";
import Link from "next/link";
import PosterPreview from "@/components/posterPreview/PosterPreview";
import './MoviesListCard.css'

interface MoviesListCardProps {
    movie: IMovieShortModel;
    selectedGenreId?: number;
}

const MoviesListCard = ({movie, selectedGenreId}: MoviesListCardProps) => {
    const href = selectedGenreId
        ? `/movies/${movie.id}?with_genres=${selectedGenreId}`
        : `/movies/${movie.id}`;

    return (
        <li className={'item'}>
            <Link href={href}>
                <PosterPreview poster_path={movie.poster_path} title={movie.title}/>
                <p className={'movie-title'}>{movie.title}</p>
                <p>{movie.release_date}</p>
            </Link>
        </li>
    );
};

export default MoviesListCard;
