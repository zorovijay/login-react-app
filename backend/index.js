const express=require("express")
const cors=require("cors")

const app=express()
app.use(cors())

var username="vijay@gmail.com"
var password="12345"

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.post("/api/login",function(req,res){
    if(req.body.username===username && req.body.password===password){
        res.send(true)
    }else{
        res.send(false)
    }
})

app.listen(5000,function(){
    console.log("Server started....")
})