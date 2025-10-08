const server = require('express');
const app = server();
const user = require('./Data');
// app.use();


app.listen(3000, () => {
    console.log("sever is  started")
})

app.get(("/user"), (req, res) => {
    res.send(
        {
            data: user.data
        }
    )
})
