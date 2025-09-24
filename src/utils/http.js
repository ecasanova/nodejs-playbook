function json(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function notFound(res) {
  json(res, 404, { message: 'Recurso no encontrado' });
}

function methodNotAllowed(res) {
  json(res, 405, { message: 'Método no permitido' });
}

module.exports = {
  json,
  notFound,
  methodNotAllowed,
};
