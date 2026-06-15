import { Link } from "react-router-dom";
import Backup from "../assets/images/backup.png"


export const Card = (props) => {
    const image = props.poster_path ? `https://image.tmdb.org/t/p/w500/${props.poster_path}` : `https://image.tmdb.org/t/p/w500/${Backup}`;
    return (
    <div className="max-w-sm bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700 m-3">
        <Link to={`/movie/${props.id}`}>
            <img className="rounded-t-lg" src={image} alt="image of movie" />
        </Link>
        <div className="p-5">
            <Link to={`/movie/${props.id}`}>
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{props.original_title}</h5>
            </Link>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">{props.overview}</p>
        </div>
    </div>
    )
}
