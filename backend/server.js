const express = require('express')
require('dotenv').config() // Load environment variables from .env file
const sql = require('mssql')
const dbConfig = require('./config/db')
const prospectRoutes = require('./routes/prospectRoute')
const memberRoutes = require('./routes/memberRoute')
const loanApplicationRoutes = require('./routes/loanApplicationRoute')
const announcementRoutes = require('./routes/announcementRoute')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const rateLimit = require('express-rate-limit')

const app = express()
const port = process.env.PORT

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again later."
})

app.get('/', (req, res) => {
    res.send("Hello world")
})
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})


// Middleware for application
app.use(cors({
  origin: process.env.CLIENT_URL, 
  credentials: true // Allow credentials (cookies, authorization headers, etc.)
}))
app.use(limiter);
app.use(express.json()) // Middleware to parse JSON bodies
app.use(cookieParser()) // Middleware to parse cookies

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

// routes
app.use('/api/prospects', prospectRoutes)
app.use('/api/members', memberRoutes)
app.use('/api/loans', loanApplicationRoutes)
app.use('/api/announcements', announcementRoutes)

// Connect to SQL Server
sql
  .connect(dbConfig)
  .then(() => {
    console.log("Connected to SQL Server");
    // Start server
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });