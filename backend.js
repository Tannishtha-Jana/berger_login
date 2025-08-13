// const { urlencoded } = require('body-parser')
// const { configDotenv } = require('dotenv')
const express = require('express')
const app = express()

require('dotenv').config()
console.log(process.env.port)

let c = 0 ;

app.use(express.json())
// app.use(urlencoded:{extended:true})

app.use((req, res, next)=>{

    c++;
   console.log(c)
   next()
})

app.get('/', (req, res) => {
  res.send(`Welcome ${process.env.username}`)
})

app.get('/name', (req, res) => {
  res.send('Hello Saptati!')
})

app.post('/login',(req,res)=>{

    const {username,password} = req.body
    console.log(username,password)

    // Database add username , password 

    res.status(200).json({
        message : "recieved"
    })

})

app.listen(process.env.port, () => {
  console.log(`Example app listening on port 3000`)
})
