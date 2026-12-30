import express from "express"
import { blogController, authenticationController, userController } from "./Modules/index.js"
import { globalErrorHandler } from "./Middleware/index.js";
import { connectToDb } from "./DB/connection.db.js";
import "./DB/models/index.js";
import { PORT } from "./config.js";

////// middleware ////////
const app = express();

////////// routes ///////////
app.use(express.json())
app.use("/auth", authenticationController)
app.use("/user", userController)
app.use("/blog", blogController)

/////////// globalErrorHandler /////////// 
app.use(globalErrorHandler)

/////// route not found ////////////////
app.all("{/*dummy}", (req, res) => {
    res.status(404).json({ message: "route not found" })
})

/////////////// DB //////////////
connectToDb(app, PORT)