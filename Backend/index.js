import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();
import bookRoute from "./route/book.route.js";
import userRoute from "./route/user.route.js";
const PORT = process.env.PORT || 4000;
const URI = process.env.MongoDBURI;

const app = express();
// connect to mongoDB
try {
  mongoose.connect(URI);
  console.log("Connected to mongoDB");
} catch (error) {
  console.log("Error: ", error);
}
const allowedOrigins = [process.env.FRONTEND_URL];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps, Postman)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

// defining routes
app.use("/book", bookRoute);
app.use("/user", userRoute);

app.get("/", async (req, res) => {
  try {
    res.send("hello")
  } catch (error) {}
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
