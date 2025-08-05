require('dotenv').config();
const express = require('express');
const app = express();
const db = require('./models');

app.use(express.json());
app.use('/api/users', require('./routes/user.routes'));

const PORT = process.env.PORT || 3000;

db.sequelize.sync({ force: false }).then(() => {
  console.log('Database connected and synced');
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
