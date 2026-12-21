const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('trust proxy', true);

app.get('/', (req, res) => {
  const visitorIp = req.ip;
  const time = new Date().toISOString();
  console.log(`[${time}] New visitor IP: ${visitorIp}`);
  res.send('<h1>Welcome to the site!</h1>');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
