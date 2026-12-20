
const storage = require('./storage');
const { sendJson, parseBody } = require('./utils');
const { validateMovie } = require('./validate');
const { randomUUID } = require('node:crypto');

// GET all movies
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

// GET movie by ID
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

    return sendJson(res, 200, { data: movie });
}

// POST create movie
async function createMovie(req, res) {
    let body;

    try {
        body = await parseBody(req);
    } catch (error) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Invalid JSON body'
            }
        });
    }

    const { errors, data } = validateMovie(body);

    if (errors.length > 0) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    const now = new Date().toISOString();

    const movie = {
        id: randomUUID(),
        ...data,
        createdAt: now,
        updatedAt: now
    };

    const movies = await storage.getAll();
    movies.push(movie);

    await storage.saveAll(movies);

    res.setHeader('Location', `/api/movies/${movie.id}`);

    return sendJson(res, 201, { data: movie });
}

// PUT replace movie
async function updateMovie(req, res, id) {
    const movies = await storage.getAll();
    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: 'Movie not found'
            }
        });
    }

    let body;

    try {
        body = await parseBody(req);
    } catch (error) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Invalid JSON body'
            }
        });
    }

    const { errors, data } = validateMovie(body);

    if (errors.length > 0) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    movies[index] = {
        id: movies[index].id,
        ...data,
        createdAt: movies[index].createdAt,
        updatedAt: new Date().toISOString()
    };

    await storage.saveAll(movies);

    return sendJson(res, 200, {
        data: movies[index]
    });
}

// PATCH update selected fields
async function patchMovie(req, res, id) {
    const movies = await storage.getAll();
    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: 'Movie not found'
            }
        });
    }

    let body;

    try {
        body = await parseBody(req);
    } catch (error) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Invalid JSON body'
            }
        });
    }

    if (Object.keys(body).length === 0) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'No fields provided'
            }
        });
    }

    // Validate only fields supplied by the client.
    // Unknown and server-managed fields are ignored.
    const { errors, data } = validateMovie(body, true);

    if (errors.length > 0) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    movies[index] = {
        ...movies[index],
        ...data,
        updatedAt: new Date().toISOString()
    };

    await storage.saveAll(movies);

    return sendJson(res, 200, {
        data: movies[index]
    });
}

// DELETE movie
async function deleteMovie(req, res, id) {
    const movies = await storage.getAll();
    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: 'Movie not found'
            }
        });
    }

    movies.splice(index, 1);

    await storage.saveAll(movies);

    res.writeHead(204);
    return res.end();
}

module.exports = {
    getMovies,
    getMovie,
    createMovie,
    updateMovie,
    patchMovie,
    deleteMovie
};
