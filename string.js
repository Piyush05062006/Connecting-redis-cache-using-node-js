const client = require('./client');
async function init(){
    await client.set('msg:6','Hey from Nodejs');
    const result=await client.get("user:3");
    console.log("Result ->",result);
}
init();