console.log("Hello world");









const express = require("express");
const app = express();

const PORT=5000;

app.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`)
});

app.get("/",(req, res) => {
res.send("Swekshya")
});
console.log("hello")