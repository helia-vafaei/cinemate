import { Card } from "../components";
import { useFetch } from "../hooks/useFetch";
import { useSearchParams } from "react-router-dom";


export const Search = (props) => {
    const [searchParams] = useSearchParams();
    const queryTerm = searchParams.get("query");
    const {data:movies} = useFetch(props.apiPath,queryTerm);

    return (
        <main>
            <section className="py-7">
                <p className="text-3xl text-gray-700 dark:text-white">
                    {movies.length===0?`No result found for '${queryTerm}'`:`Results for '${queryTerm}'`}
                </p>
            </section>
        <section className="max-w-7xl mx-auto py-7">
            <div className="flex justify-start flex-wrap other:justify-evenly">       
                {movies.map((movie)=>(
                    <Card id={movie.id} key={movie.id} poster_path={movie.poster_path} original_title={movie.original_title} overview={movie.overview}/>
                ))
                }
                
                    
            </div>
        </section>
    </main>
    )
}
