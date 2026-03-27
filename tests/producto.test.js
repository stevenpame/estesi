import request from "supertest"
import mongoose from "mongoose"
import app from "../app.js"
import conectarDB from "../config/db.js"
import Producto from "../models/producto.js"

beforeAll(async () => {
  process.env.NODE_ENV = "test"
  await conectarDB()
})

afterEach(async () => {
  await Producto.deleteMany()
})

afterAll(async () => {
  await mongoose.connection.close()
})

describe("CRUD Productos", () => {

  const productoEjemplo = {
    codigo: 1,
    nombre: "Camisa",
    precio: 50000,
    categoria: "Ropa"
  }

  it("Debe crear un producto", async () => {
    const res = await request(app)
      .post("/api/productos")
      .send(productoEjemplo)

    expect(res.statusCode).toBe(201)
    expect(res.body.nombre).toBe("Camisa")
  })

  it("Debe obtener todos los productos", async () => {
    await Producto.create(productoEjemplo)

    const res = await request(app)
      .get("/api/productos")

    expect(res.statusCode).toBe(200)
    expect(res.body.length).toBe(1)
  })

  it("Debe obtener un producto por ID", async () => {
    const producto = await Producto.create(productoEjemplo)

    const res = await request(app)
      .get(`/api/productos/${producto._id}`)

    expect(res.statusCode).toBe(200)
    expect(res.body.nombre).toBe("Camisa")
  })

  it("Debe actualizar un producto", async () => {
    const producto = await Producto.create(productoEjemplo)

    const res = await request(app)
      .put(`/api/productos/${producto._id}`)
      .send({ precio: 60000 })

    expect(res.statusCode).toBe(200)
    expect(res.body.precio).toBe(60000)
  })

  it("Debe eliminar un producto", async () => {
    const producto = await Producto.create(productoEjemplo)

    const res = await request(app)
      .delete(`/api/productos/${producto._id}`)

    expect(res.statusCode).toBe(200)
  })

  it("Debe retornar 404 si no existe", async () => {
    const idFake = new mongoose.Types.ObjectId()

    const res = await request(app)
      .get(`/api/productos/${idFake}`)

    expect(res.statusCode).toBe(404)
  })

})