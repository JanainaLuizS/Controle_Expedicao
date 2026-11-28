import express from 'express'
import { sequelize } from './database.js'
import{produtosRoutes} from './routes/produtosRoutes.js'

const app = express()

app.use(express.json())//precisa colocar pra receber requisição em json


app.get('/', (req, res) => {
    console.log ('cheguei')  
    res.send('Funcionando')
})

async function iniciar() { //função p chamar o BD
    try {
        await sequelize.sync()
        app.listen(3000, () => {
            console.log("Servidor rodando em http://localhost:3000")
        })
    } catch (erro) {
        console.error('Falha ao iniciar API', erro.message)
    }

}
iniciar() //to chamando a função de cima