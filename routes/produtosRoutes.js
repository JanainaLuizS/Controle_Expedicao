import { Router } from "express";
import { cadastrarProduto, atualizarProduto, listarProduto, buscarPorId, excluirProduto } from '../controllers/produtoController.js'


export const produtosRoutes = Router() // arruma a rotas por nós

produtosRoutes.post('/', cadastrarProduto)  //essa rota /produtos,chama a função no controller p cadastra e precisa usar o body vc deve colocar o nome e trará está resposta 
produtosRoutes.put('/:id', atualizarProduto) //vai atualizar pelo id os produtos 
produtosRoutes.get('/', listarProduto) //vai listar os produtos   
produtosRoutes.get('/:id', buscarPorId)  //vai buscar pelo id os produtos   
produtosRoutes.delete('/:id',excluirProduto) //vai deletar pelo id os produtos 