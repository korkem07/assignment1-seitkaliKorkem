function sendJson(res, status, data) {
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8'
    });

    res.end(JSON.stringify(data));
}

async function parseBody(req) {
    let body = '';

    // Decode UTF-8 correctly even when a character spans two chunks.
    req.setEncoding('utf8');
    for await (const chunk of req) {
        body += chunk;
    }

    if (!body.trim()) {
        throw new Error('Request body is empty');
    }

    const data = JSON.parse(body);

    if (
        data === null ||
        typeof data !== 'object' ||
        Array.isArray(data)
    ) {
        throw new Error('Body must be a JSON object');
    }

    return data;
}

module.exports = {
    sendJson,
    parseBody
};
