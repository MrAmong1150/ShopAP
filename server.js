require('express');
const { Store } = require('./src/store');
const { createApp } = require('./src/app');

const PORT = Number(process.env.PORT) || 3000;
const store = new Store();
const app = createApp(store);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`ShopAP server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
