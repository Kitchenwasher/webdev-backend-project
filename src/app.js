import express from "express";
import cors from "cors";

const app = express();

app.use(express.json({ limit: "16kb" }))
app.use(express.urlencoded({ extended: true, limit: "16kb" }))
app.use(express.static("public"))
//cors config
app.use(cors({
  origin: process.env.ORIGIN.split(",") || "http://localhost:3000",
  credentials: true,
  methods: ["put", "get", "post", "delete", "patch", "options"],
  allowedHeaders:["content-type", "authorization"],
}))

//import routes
import healthcheckRouter from "./routes/healthcheck.route.js";
import authRouter from "./routes/auth.route.js";

app.use("/api/v1/healthcheck", healthcheckRouter);
app.use("/api/v1/auth", authRouter);
app.use((err, req, res, next) => {
  const errcode = err.statusCode || 500;
  res
    .status(errcode)
    .json({
      statuscode: errcode,
      errors: err.errors||[],
      success: false,
      data:null,
      message: err.message || "something went wrong baby",
      ...(process.env.NODE_ENV === "development" && { stack: err.stack })
    })

})

export default app;
