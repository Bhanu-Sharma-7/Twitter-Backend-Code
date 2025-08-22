import express from 'express'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import { v2 as cloudinary } from 'cloudinary'

import authRouter from './routers/auth.route.js'
import postRouter from './routers/post.route.js'
import userRouter from './routers/user.route.js'
import notificationRouter from './routers/notification.route.js'

import connectDB from './config/db.js'

dotenv.config()
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})
const app = express()
const PORT = 5000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.use(cookieParser())
app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)
app.use('/api/posts', postRouter)
app.use('/api/notifications', notificationRouter)

app.listen(PORT, () => {
    connectDB()
    console.log(`Server is running at: http://localhost:${PORT}`)
})