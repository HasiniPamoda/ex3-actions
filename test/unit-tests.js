const chai = require("chai");
const functions = require("../functions");

suite("Unit tests", function() {

    test("sayHello returns the greeting", function() {
        chai.assert.equal(functions.sayHello(), "Hello world!!");
    });

});