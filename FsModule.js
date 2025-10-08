const fs=require('fs');

fs.writeFile('message.txt','node.js  file system',(err)=>
{
    if(err)
{
    console.log("error while writing data");
}

else{

    console.log("file created")
}


});

