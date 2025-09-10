const info = (...params) => {
  if (process.env.NODE_ENV !== 'test') {
    console.log(new Date().toISOString(), ...params);
  }
};

const error = (...params) => {
  if (process.env.NODE_ENV !== 'test') {
    console.error(new Date().toISOString(), ...params);
  }
};

const requestLogger = (req, res, next) => {
  info(`${req.method} ${req.path} ${JSON.stringify(req.body).substring(0, 200)}`);
  next();
};

module.exports = {
  info,
  error,
  requestLogger
};