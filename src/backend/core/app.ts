import express from "express"
import cors from "cors"
import errorHandler from "./middleware/errorHandler";
import router from "./router/users.router";
const app = express();
app.use(express.json())
app.use(cors())

app.use((req,res,next)=>{
  console.log(` url ${req.path} method ${req.method}`)
  next()
})

app.use(router)

app.get("/health",(_req,res)=>{
    res.json({
        status:"ok"
    })
})

app.use(errorHandler)

export default app