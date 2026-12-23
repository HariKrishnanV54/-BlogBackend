require("dotenv").config();
const express = require("express");
const cors = require("cors");
const routes = require("./routes/allRoutes");
const errorMiddleware = require("./middlewares/errorMiddleware");
require("./config/db");

// Create server using express package
const server = express();

// Enable CORS in server
server.use(cors());

// Parse JSON to JS content
server.use(express.json());

// Use custom routes
server.use(routes);

// Resolve root API using express
server.get('/', (req, res) => {
    res.status(200).send('<h1>Server started and waiting for the client requests</h1>');
});

// Centralized error middleware
server.use(errorMiddleware);

// Setup a port number (with 3000 as fallback)
const PORT = process.env.PORT || 3000;

// Start server to listen for client requests
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});