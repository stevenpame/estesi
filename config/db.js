import mongoose from 'mongoose'
import dotenv from 'dotenv'


dotenv.config({ path: './.env' })
const conectarDB = async () => {
  try {

    const uri =
      process.env.NODE_ENV === "test"
        ? process.env.MONGODB_TEST_URI
        : process.env.MONGODB_URI

    await mongoose.connect(uri)

    console.log('MongoDB conectado')

  } catch (err) {
  console.error("Error conectando a MongoDB:", err.message)
  throw err
}
}

export default conectarDB 