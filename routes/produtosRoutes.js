import { Router } from "express";
import { cadastrarProduto, atualizarProduto, listarProduto, buscarPorId, excluirProduto } from '../controllers/produtoController.js'


export const produtoRoutes = Router() // arruma a rotas por nós

produtoRoutes.post('/', cadastrarProduto)  //essa rota /produtos,chama a função no controller p cadastra e precisa usar o body vc deve colocar o nome e trará está resposta 
produtoRoutes.put('/:id', atualizarProduto) //vai atualizar pelo id os produtos 
produtoRoutes.get('/', listarProduto) //vai listar os produtos   
produtoRoutes.get('/:id', buscarPorId)  //vai buscar pelo id os produtos   
produtoRoutes.delete('/:id',excluirProduto) //vai deletar pelo id os produtos 