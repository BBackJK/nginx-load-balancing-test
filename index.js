const app = require('express')();
const uuid = require('uuid');

const uid = uuid.v4();

const port = 3000;

app.get('/', (req, res) =>{
  res.send(uid);
});

app.listen(port, () =>{
  console.log(`[APP LOG] application server start on port ${port}`);
});