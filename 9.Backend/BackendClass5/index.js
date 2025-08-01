// app create
const express = require("express");
const app = express();

// PORT find krna
require("dotenv").config();
const PORT = process.env.PORT || 5000;

// middleware add krna h
app.use(express.json());
const fileupload = require("express-fileupload");
app.use(fileupload({
    useTempFiles : true,
    tempFileDir : '/tmp/',
}));

// db se connect
const db = require("./config/database");
db.connect();

// cloud se connect
const cloudinary = require("./config/cloudinary");
cloudinary.cloudinaryConnect();

// api route mount krna hai
const Upload = require("./routes/FileUpload");
app.use('/api/v1/upload',Upload);

// activate user
app.listen(PORT, () => {
    console.log(`App is running at ${PORT}`);
})