const http = require('http');
const { parseJsonBody } = require('./utils/bodyParser');
const { json, notFound, methodNotAllowed } = require('./utils/http');
const config = require('./config');
const modules = require('../data/modules.json');
const { addStudySession, getStudySessions } = require('./store');

const server = http.createServer(async (req, res) => {
  const { method, url } = req;
  const requestUrl = new URL(url, `http://${req.headers.host}`);
  const path = requestUrl.pathname;

  // Basic CORS headers for local testing
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  try {
    if (path === '/api/health') {
      if (method !== 'GET') {
        methodNotAllowed(res);
        return;
      }

      json(res, 200, {
        status: 'ok',
        app: config.appName,
        environment: config.environment,
      });
      return;
    }

    if (path === '/api/modules') {
      if (method !== 'GET') {
        methodNotAllowed(res);
        return;
      }

      const completed = modules.filter(module => module.completed).length;
      json(res, 200, {
        data: modules,
        meta: {
          total: modules.length,
          completed,
          pending: modules.length - completed,
        },
      });
      return;
    }

    if (path === '/api/study-log') {
      if (method === 'GET') {
        json(res, 200, {
          data: getStudySessions(),
        });
        return;
      }

      if (method === 'POST') {
        const body = await parseJsonBody(req);
        if (!body) {
          json(res, 400, { message: 'El cuerpo de la petición no puede estar vacío' });
          return;
        }

        const hours = Number(body.hours);
        const topic = typeof body.topic === 'string' ? body.topic.trim() : '';
        const notes = typeof body.notes === 'string' ? body.notes.trim() : '';
        const date = body.date;

        if (!topic) {
          json(res, 422, { message: 'El campo "topic" es obligatorio' });
          return;
        }

        if (Number.isNaN(hours) || hours <= 0) {
          json(res, 422, { message: 'El campo "hours" debe ser un número mayor que 0' });
          return;
        }

        const entry = addStudySession({ date, hours, topic, notes });
        json(res, 201, { data: entry });
        return;
      }

      methodNotAllowed(res);
      return;
    }

    notFound(res);
  } catch (error) {
    console.error(error);
    json(res, 500, { message: 'Error interno del servidor' });
  }
});

server.listen(config.port, () => {
  console.log(`${config.appName} escuchando en http://localhost:${config.port}`);
});
