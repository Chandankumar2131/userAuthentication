const express = require('express');
const app = express();
require('dotenv').config();
const database = require('./config/database');
const authRouter = require('./routes/authRoute');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('cookie-parser');
const PORT = process.env.PORT
database.dbConnection();

app.use(express.json());
app.use(cors());
app.use(cookieParser());

app.use('/api/v1/',authRouter);


app.get("/", (req, res) => {
  return res.json({
    success: true,
    message: "Your server is up and running 🚀",
  });
});

app.listen(PORT, () => {
  console.log(`App is running at port ${PORT}`);
});
