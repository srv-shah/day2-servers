const express = require("express");

let app = express();   //server ka instance create karna

app.get('/', (req, res) => {
    res.send("Hello jii Hello");
});
app.get('/about', (req, res)=>{
    res.send('This is about page');
});
app.get('/home', (req, res)=>{
    res.send('this is home page')
});

app.listen(3000);  // sarver start karna 