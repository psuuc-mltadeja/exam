const express = require("express")
const session = require("express-session")
const connectDB = require("./db/connection")
const app = express()
const userRoutes = require("./routes/userRoutes")

connectDB();

app.use(session({
    secret: "mysupersecretkey",
    resave:false,
    saveUninitialized: true
}))
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use("/users", userRoutes)

app.set("view engine", "ejs")

app.listen(3000, ()=>{
    console.log("running http://localhost:3000/")
})