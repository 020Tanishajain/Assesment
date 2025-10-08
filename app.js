const server=require('express');

const multiply=require('./math');

const app=server();




app.get(("/"),(req,res)=>
{

    res.send(
        {
         data:multiply.mul(5,6)

        }
    )
})

app.listen((3000),()=>
{
    console.log(("server is runinng"))
})