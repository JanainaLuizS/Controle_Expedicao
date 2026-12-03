import {app} from  './app.js'
import { sequelize } from './database.js'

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