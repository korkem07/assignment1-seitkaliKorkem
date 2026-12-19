
const fs = require('node:fs/promises');
const path = require('node:path');

const FILE = path.join(__dirname, '../data/movies.json');

async function getAll() {
    try {
        const data = await fs.readFile(FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await fs.mkdir(path.dirname(FILE), { recursive: true });
            await fs.writeFile(FILE, '[]', 'utf8');
            return [];
        }

        throw error;
    }
}

async function saveAll(movies) {
    await fs.writeFile(
        FILE,
        JSON.stringify(movies, null, 2),
        'utf8'
    );
}

async function getById(id) {
    const movies = await getAll();
    return movies.find(movie => movie.id === id);
}

module.exports = { getAll, saveAll, getById };
