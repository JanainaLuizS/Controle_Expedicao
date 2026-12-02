import express from 'express'
import { sequelize } from './database.js'
import{produtosRoutes} from './routes/produtosRoutes.js'

export const app = express()

app.use(express.json())//precisa colocar pra receber requisição em json

app.use('/produtos', produtosRoutes)

app.get('/', (req, res) => {
    console.log ('cheguei')  
    res.send('Funcionando')
})