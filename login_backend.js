const express = require("express");
require("dotenv").config();
const cors = require("cors")

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors())


// //new route 
// app.get ('/name', (req,res)=>{
//   res.send('helloo')
// })


// app.post('/menu',(req, res)=>{
  
  // way 1 : Destructuring objects 
  //const {name,age } = req.query

  // way 2 : Directly accessing the key from object .
  // const name = req.query.name
  // const age = req.query.age

  //const id = req.params.id

//   console.log(req.query)
//   console.log(req.params)

//   res.send("Sermer Recieved")
  
// })

// Logging middleware for sku
// let count = 0 ;
app.use((req, res, next) => {
  console.log(`Received ${req.method} request on ${req.url}`);
  next();
});

// app.get('/', (req, res) => {
//   res.send(`Welcome `)
// })
// app.post('/index',(req,res)=>{
//     const {username} = req.body;
//     console.log('login successful');
//     res.send(`Welcome`)
// })

// // Login route for sku 
// app.post('/sku', (req, res) => {
//   count++;
//   const {sku} = req.body;
//   console.log("sku data received:");
//   console.log("sku:", sku);
//   console.log("count:", count);

//   res.json({
//     message : "Welcome"
//   });
// })

// //route for customer code
// app.post('/cust', (req, res) => {
//   const {cust} = req.body;
//   console.log("data received:");
//   console.log("customer code :", cust);

//   res.json({
//     message : "Welcome"
//   });
// })


// // Logging middleware
// app.post("/login", (req, res) => {
//   const { username, password } = req.body;

//   console.log("Login data received:");
//   console.log("Username:", username);
//   console.log("Password:", password);
  
//     res.json({ message: "Login successful!" });
// });


//new test route ---->>>>>

//req.query
app.get('/test',(req,res)=>{
  const {roll,name} = req.query;
  // const name = req.query.n;

    console.log(req.query);
    console.log('roll is:',roll);
    console.log('name is ',name);
  res.send('new test(get for test)!!!!!')
  console.log('WELCOME for test get');
})

app.get('/test1/:i',(req,res)=>{
  const id = req.params.i;
  console.log('id received:',id);
  res.send('new test(get for test1)!!!!!')
  console.log('WELCOME for test1 get');
})

//req,body
app.post('/test',(req,res)=>{
  const test = req.body;
  console.log('test received!!');
  console.log('body:',test);
  res.send('new test(post) !!!!!')
})

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
