import mongoose from "mongoose";

const MAX_ATTEMPTS = 5;

const connectDB = async (attempt = 1) => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // Deliberately NOT process.exit(1).
    // Exiting makes Render restart the server, which fails again, forever.
    console.error(
      `MongoDB connection error (attempt ${attempt}/${MAX_ATTEMPTS}): ${error.message}`
    );

    if (attempt < MAX_ATTEMPTS) {
      const wait = Math.min(30000, attempt * 5000);
      console.log(`Retrying in ${wait / 1000}s…`);
      setTimeout(() => connectDB(attempt + 1), wait);
    } else {
      console.error(
        "Could not reach MongoDB. The server is still running — check MONGO_URI."
      );
    }
  }
};

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected");
});

mongoose.connection.on("reconnected", () => {
  console.log("MongoDB reconnected");
});

export default connectDB;