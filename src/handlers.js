
const storage = require('./storage');
const { sendJson } = require('./utils');

async function getMovies(req, res, url) {
    let movies = await storage.getAll();

    const genre = url.searchParams.get('genre');

    if (genre !== null) {
        movies = movies.filter(movie =>
            movie.genre.toLowerCase() === genre.toLowerCase()
        );
    }

    return sendJson(res, 200, {
        count: movies.length,
        data: movies
    });
}

async function getMovie(req, res, id) {
    const movie = await storage.getById(id);

    if (!movie) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: 'Movie not found'
            }
        });
    }

    return sendJson(res, 200, {
        data: movie
    });
}

module.exports = { getMovies, getMovie };
