const chai = require("chai");
const chaiHttp = require("chai-http");
const server = require("../server");

chai.use(chaiHttp);

suite("Integration tests", function() {

    test("GET /hello returns 200 and the greeting", function() {
        return chai.request(server.app).get("/hello").then(function(response) {
            chai.assert.equal(response.status, 200);
            chai.assert.equal(response.text, "Hello world!!");
        });
    });

});