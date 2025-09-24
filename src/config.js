const DEFAULT_PORT = Number(process.env.PORT) || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

module.exports = {
  appName: process.env.APP_NAME || 'nodejs-course-sample',
  port: DEFAULT_PORT,
  environment: NODE_ENV,
};
