// step1: create folder
// step2: move into that folder
// step3: nmp init -y
// step4: open folder in vscode
// step5: npm i express
// step6: create server.js

// server instantiate
const express = require('express');
const app = express();

// used to parse req.body in express -> PUT or POST
const bodyParser = require('body-parser');

// specifically parse json data & add it to the request.body object
app.use(bodyParser.json());

// activate the server on xyz port
const port = 9000;
app.listen(port, () => {
    console.log("server started at port " + port + ".");
});

// routes
app.get('/', (request,response) => {
    response.send("hello jee, kaise ho saree");
})

app.post('/api/cars', (request,response) => {
    const {name, brand} = request.body;
    console.log(name);
    console.log(brand);
    response.send("car submitted successfully")
})

const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/myDatabase',{
    // useNewUrlParser:true,
    // useUnifiedTopology:true
})
.then(() => {console.log("Connection Successful")})
.catch((error) => {console.log("Received an error")});