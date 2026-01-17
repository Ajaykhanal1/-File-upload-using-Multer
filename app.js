const express = require('express');
const multer = require('multer');

const app = express();

app.use(express.static(__dirname));

const upload = multer({
    dest: 'uploads/'
});

app.post('/uploads',upload.single('file'),(req,res)=>{
    if(!req.file){
        return res.send("No file Uploaded..")
    }
    res.send(`File uploaded successfully: ${req.file.originalname}`);
});

app.listen(3000,()=>{
    console.log("Server is running..")
});