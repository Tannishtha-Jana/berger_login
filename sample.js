console.log("Hello1")
setTimeout(()=>{
    console.log("Timer ")
},0)

console.log("Hello2")

// asynchronous concept : 
const data = {
    username : "Sonu",
    password : 123 
}

fetch('https://jsonplaceholder.typicode.com/todos/1',{
    method:'Post',
    headers:{

    },
    body: JSON.stringify(data)
})





