import 'dotenv/config'
import express, { json } from 'express'
import cors from 'cors'
import router from './routes/producto.js'

//crear la app con express
const app = express()

//habilitar que pueda trabajar con datos json
app.use(json())
/**
 * habilitar para que se pueda acceder a las rutas desde
 * cualquier sitio
 * */
app.use(cors())

//llamar a las rutas que devuelva router
app.use('/api/productos', router)

export default app

// Solo levantar el servidor si este archivo es el punto de entrada principal
// Esto permite que los tests importen la app sin iniciar el servidor
if (process.argv[1] === new URL(import.meta.url).pathname.replace(/^\//, '')) {
  import('./config/db.js').then(({ default: conectarDB }) => {
    conectarDB()
    const PORT = process.env.PORT || 3000
    app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`))
  })
}
