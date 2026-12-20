function validateMovie(body, partial = false) {
    // title and genre are required; year and rating are optional.
    const errors = [];
    const data = {};

    if (!partial || 'title' in body) {
        if (typeof body.title !== 'string' || !body.title.trim()) {
            errors.push('title is required and must be a string');
        } else {
            data.title = body.title.trim();
        }
    }

    if (!partial || 'genre' in body) {
        if (typeof body.genre !== 'string' || !body.genre.trim()) {
            errors.push('genre is required and must be a string');
        } else {
            data.genre = body.genre.trim();
        }
    }

    if ('year' in body) {
        if (
            !Number.isInteger(body.year) ||
            body.year < 1888 ||
            body.year > new Date().getFullYear()
        ) {
            errors.push('year must be a valid integer');
        } else {
            data.year = body.year;
        }
    }

    if ('rating' in body) {
        if (
            typeof body.rating !== 'number' ||
            !Number.isFinite(body.rating) ||
            body.rating < 0 ||
            body.rating > 10
        ) {
            errors.push('rating must be between 0 and 10');
        } else {
            data.rating = body.rating;
        }
    }

    return { errors, data };
}

module.exports = { validateMovie };
