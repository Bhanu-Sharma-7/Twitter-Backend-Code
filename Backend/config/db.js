import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI)
        console.log(`MongoDB is connected: ${conn.connection.host}`)
    } catch (error) {
        console.log(`Connection Error is: ${error.message}`)
        process.exit(1)
    }
}

export default connectDB