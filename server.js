const express = require("express");
const functions = require("./functions");

const app = express();
const port = 9000;

app.get("/hello", functions.helloRoute);

// only listen when run directly, not when tests require this file
if (require.main === module) {
    app.listen(port, function() {
        console.log("Listening on " + port);
    });
}

module.exports.app = app;