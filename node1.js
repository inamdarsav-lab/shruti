const express = require('express');
const app = express();
app.use((req,res)=>{
    res.send('my first code')
})

app.listen(5000);