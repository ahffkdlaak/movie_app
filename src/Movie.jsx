import './Movie.css'

/**
 * @param {{year: string, title: string, summary: string, poster: string }} props
 */

function Movie({ id, title, year, summary, poster }) {
    return (
        <div class="movie">
            <img src={poster} alt={title} title={title} />
            <div class="movie__data"></div>
                <h3 class="movie__title">{title}</h3>
                <h5 class="movie__year">{year}</h5>
                <p class="movie__summary">{summary}</p>
        </div>
    )
}

export default Movie