const mongoose = require('mongoose');

const connectionString = process.env.DB_CONNECTION_STRING;

mongoose.connect(connectionString)
    .then(() => {
        console.log("DataBase connected successfully");
    })
    .catch((err) => {
        console.log("DataBase connection failed", err);
    });