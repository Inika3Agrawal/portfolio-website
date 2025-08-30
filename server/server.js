// import './config/instrument.js'
// import * as Sentry from "@sentry/node"
import express from 'express'
import cors from 'cors'
import dotenv from "dotenv";
dotenv.config();
import connectDB from './config/db.js'
import connectCloudinary from './config/cloudinary.js'
import userRoutes from './routes/UserRoutes.js'

const app = express();

// Connect to DB
await connectDB();   // must be invoked
await connectCloudinary();

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], // ✅ Added OPTIONS
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

app.options("*", cors());   // ✅ works

app.use(express.json());

// Routes
app.get('/', (req, res) => res.send("API Working"));
// app.get("/debug-sentry", function mainHandler(req, res) {
//   throw new Error("My first Sentry error!");
// });

// app.post("/webhooks", clerkWebhooks);

app.use('/api/user', userRoutes);

// Port
const PORT = process.env.PORT || 5000;

// The error handler must be registered before any other error middleware and after all controllers
// Sentry.setupExpressErrorHandler(app);

// Optional fallthrough error handler
// app.use(function onError(err, req, res, next) {
//   res.statusCode = 500;
//   res.end(res.sentry + "\n");
// });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});








