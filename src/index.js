import app from "./app.js";
import { connectToMongoDB } from "./DB/connectDB.js";

const port = process.env.PORT || 3000;



connectToMongoDB()
  .then(
    app.listen(port, () => {
      console.log(`Server is running on port http://localhost:${port}`);
    })
  )
  .catch(err => {
    console.error("❌❌ db connection error:", err);
    process.exit(1);
  })