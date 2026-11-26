function sayHello() {
    return "Hello world!!";
}

function helloRoute(request, response) {
    response.send(sayHello());
}

module.exports.sayHello = sayHello;
module.exports.helloRoute = helloRoute;