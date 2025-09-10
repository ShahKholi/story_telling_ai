const checkHealth = (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'story-teller-api'
  });
};

module.exports = {
  checkHealth
};