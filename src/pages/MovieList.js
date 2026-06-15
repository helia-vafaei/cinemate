import { Card } from "../components";
import { useFetch } from "../hooks/useFetch";

export const MovieList = (props) => {

    const {data:movies} = useFetch(props.apiPath);

    return (
        <main>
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
