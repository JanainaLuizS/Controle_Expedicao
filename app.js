import express from 'express'

import{produtosRoutes} from './routes/produtosRoutes.js'

export const app = express()

app.use(express.json())//precisa colocar pra receber requisição em json

app.use('/produtos', produtosRoutes)

