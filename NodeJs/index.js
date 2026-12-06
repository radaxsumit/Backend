const express = require("express");

const app = express();

app.use(express.json());

app.use((req, res, next)=>{
    console.log(`Request received at:, ${req.method} ${req.url}`);
    next();
})

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/sumit/:id", (req, res) => {
  res.send(`Hello Sumit! Your ID is ${req.params.id}`);
});

app.get("/sumit", (req, res) => {
    const {status} = req.query;
  res.send(`filtering by status ${status}`);
});


app.listen(3000, () => {
  console.log("Server is running on port 3000 http://localhost:3000");
});
