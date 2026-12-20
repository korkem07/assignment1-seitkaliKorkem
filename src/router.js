
const { sendJson } = require('./utils');
const handlers = require('./handlers');

async function router(req, res) {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname;
    const method = req.method;

    // GET API information
    if (path === '/') {
        if (method === 'GET') {
            return sendJson(res, 200, {
                name: 'Korkem Seitkali',
                group: 'SE-2533',
                variant: 2,
                resource: 'Movies',
                endpoints: [
                    'GET /',
                    'GET /api/movies',
                    'GET /api/movies/:id',
                    'POST /api/movies',
                    'PUT /api/movies/:id',
                    'PATCH /api/movies/:id',
                    'DELETE /api/movies/:id'
                ]
            });
        }

        res.setHeader('Allow', 'GET');

        return sendJson(res, 405, {
            error: {
                status: 405,
                message: 'Method Not Allowed'
            }
        });
    }

    // GET all movies and POST new movie
    if (path === '/api/movies') {
        if (method === 'GET') {
            return handlers.getMovies(req, res, url);
        }

        if (method === 'POST') {
            return handlers.createMovie(req, res);
        }

        res.setHeader('Allow', 'GET, POST');

        return sendJson(res, 405, {
            error: {
                status: 405,
                message: 'Method Not Allowed'
            }
        });
    }

    // Routes for one movie
    if (/^\/api\/movies\/[^/]+$/.test(path)) {
        const id = path.split('/')[3];

        if (method === 'GET') {
            return handlers.getMovie(req, res, id);
        }

        if (method === 'PUT') {
            return handlers.updateMovie(req, res, id);
        }

        if (method === 'PATCH') {
            return handlers.patchMovie(req, res, id);
        }

        if (method === 'DELETE') {
            return handlers.deleteMovie(req, res, id);
        }

        res.setHeader('Allow', 'GET, PUT, PATCH, DELETE');

        return sendJson(res, 405, {
            error: {
                status: 405,
                message: 'Method Not Allowed'
            }
        });
    }

    // Unknown route
    return sendJson(res, 404, {
        error: {
            status: 404,
            message: 'Not Found'
        }
    });
}

module.exports = router;
