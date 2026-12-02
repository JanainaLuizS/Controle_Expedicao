import { Produto } from "../models/Produto.js";


// 1. CADASTRAR PRODUTO (POST /produtos)

export async function cadastrarProduto(req, res) {
    // Monta o objeto agrupando os dados enviados no corpo da requisição (req.body)
    const produto = {
        nome: req.body.nome,
        codigo: req.body.codigo,
        descricao: req.body.descricao,
        estoque: req.body.estoque,
        estoqueMinimo: req.body.estoqueMinimo
    }

    // NOTA - VALIDAÇÃO DO NOME:
   
    // 2. typeof produto.nome !== "string": Garante que seja um texto (rejeita números/booleanos)
    // 3. !produto.nome.trim(): Remove espaços e checa se ficou vazio (ex: "   ")
    // 4. produto.nome.trim().length > 255: Garante o limite máximo de 255 caracteres
    if (typeof produto.nome !== "string" || !produto.nome.trim() || produto.nome.trim().length > 255) {
        return res.status(400).json({ "mensagem": "Nome é obrigatório e deve ter no máximo 255 caracteres." })
    }

    // NOTA - VALIDAÇÃO DO CÓDIGO:
    // Garante que o código seja texto, obrigatório, não apenas espaços e até 255 caracteres
    if (!produto.codigo || typeof produto.codigo !== "string" || !produto.codigo.trim() || produto.codigo.trim().length > 255) {
        return res.status(400).json({ "mensagem": "Código é obrigatório e deve ter no máximo 255 caracteres." })
    }

    // NOTA - VALIDAÇÃO DA DESCRIÇÃO (OPCIONAL / NULL):
    // Se a descrição for enviada (diferente de undefined/null), ela deve ser obrigatoriamente texto de até 255 caracteres
    if (produto.descricao && produto.descricao !== null) {
        if (typeof produto.descricao !== "string" || produto.descricao.length > 255) {
            return res.status(400).json({ "mensagem": "Descrição deve ser do tipo texto e ter no máximo 255 caracteres." })
        }
    }

    // NOTA - VALIDAÇÃO DO ESTOQUE (OBRIGATÓRIO NO CADASTRO):
    // 1. typeof produto.estoque !== "number": Rejeita textos (ex: "10")
    // 2. !Number.isInteger(produto.estoque): Rejeita decimais (ex: 10.5)
    // 3. produto.estoque < 0: Rejeita números negativos
    if (typeof produto.estoque !== "number" || !Number.isInteger(produto.estoque) || produto.estoque < 0) {
        return res.status(400).json({ "mensagem": "Informe um estoque inteiro maior ou igual a zero." })
    }

    // NOTA - VALIDAÇÃO DO ESTOQUE MÍNIMO:
    // Deve ser obrigatoriamente um número inteiro maior ou igual a zero (>= 0)
    if (typeof produto.estoqueMinimo !== "number" || !Number.isInteger(produto.estoqueMinimo) || produto.estoqueMinimo < 0) {
        return res.status(400).json({ "mensagem": "Estoque mínimo deve ser um número inteiro maior ou igual a zero." })
    }

    // NOTA - TRATAMENTO DE STRING:
    // Remove espaços das extremidades e converte descrição ausente em null para o banco de dados
    produto.nome = produto.nome.trim()
    produto.codigo = produto.codigo.trim()
    produto.descricao = produto.descricao ?? null

    try {
        // NOTA - CHECAGEM DE CÓDIGO ÚNICO:
        // Procura no banco se o código já existe. Se achar, retorna 409 Conflict
        const produtoExistente = await Produto.findOne({ where: { codigo: produto.codigo } })
        if (produtoExistente) {
            return res.status(409).json({ "mensagem": "Código de produto já cadastrado." })
        }

        // Tenta criar o produto e devolve 201 Created com os dados cadastrados
        const produtoCadastrado = await Produto.create(produto)
        return res.status(201).json(produtoCadastrado)
    } catch (erro) {
        // Captura falhas internas de banco/servidor
        return res.status(500).json({ "mensagem": "Erro ao cadastrar produto." })
    }
}

// 2. ATUALIZAR PRODUTO (PUT /produtos/:id)

export async function atualizarProduto(req, res) {
    // Converte o parâmetro ID vindo da URL para o tipo Number
    const id = Number(req.params.id)

    // NOTA - VALIDAÇÃO DE ID:
    // Checa se o ID é um número inteiro válido e maior ou igual a 1. Se inválido, retorna 400 Bad Request
    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ "mensagem": "ID inválido." })
    }

    // NOTA - REGRA DE NEGÓCIO DE ESTOQUE:
    // O saldo de estoque não pode ser alterado através da rota de atualização comum
    if (req.body.estoque !== undefined) {
        return res.status(400).json({ "mensagem": "O saldo de estoque não pode ser alterado na atualização comum do produto." })
    }

    const dadosAtualizados = {
        nome: req.body.nome,
        codigo: req.body.codigo,
        descricao: req.body.descricao,
        estoqueMinimo: req.body.estoqueMinimo
    }

    // Validação de Nome na atualização
    if (!dadosAtualizados.nome || typeof dadosAtualizados.nome !== "string" || !dadosAtualizados.nome.trim() || dadosAtualizados.nome.trim().length > 255) {
        return res.status(400).json({ "mensagem": "Nome é obrigatório e deve ter no máximo 255 caracteres." })
    }

    // Validação de Código na atualização
    if (!dadosAtualizados.codigo || typeof dadosAtualizados.codigo !== "string" || !dadosAtualizados.codigo.trim() || dadosAtualizados.codigo.trim().length > 255) {
        return res.status(400).json({ "mensagem": "Código é obrigatório e deve ter no máximo 255 caracteres." })
    }

    // Validação de Descrição na atualização
    if (dadosAtualizados.descricao && dadosAtualizados.descricao !== null) {
        if (typeof dadosAtualizados.descricao !== "string" || dadosAtualizados.descricao.length > 255) {
            return res.status(400).json({ "mensagem": "Descrição deve ser do tipo texto e ter no máximo 255 caracteres." })
        }
    }

    // Validação do Estoque Mínimo na atualização
    if (typeof dadosAtualizados.estoqueMinimo !== "number" || !Number.isInteger(dadosAtualizados.estoqueMinimo) || dadosAtualizados.estoqueMinimo < 0) {
        return res.status(400).json({ "mensagem": "Estoque mínimo deve ser um número inteiro maior ou igual a zero." })
    }

    dadosAtualizados.nome = dadosAtualizados.nome.trim()
    dadosAtualizados.codigo = dadosAtualizados.codigo.trim()
    dadosAtualizados.descricao = dadosAtualizados.descricao ?? null

    try {
        // Busca o produto pelo ID (Chave Primária)
        const produto = await Produto.findByPk(id)

        // Se o produto com o ID válido não for encontrado, retorna 404 Not Found
        if (!produto) {
            return res.status(404).json({ "mensagem": "Produto não encontrado." })
        }

        // NOTA - DUPLICIDADE DE CÓDIGO NA ATUALIZAÇÃO:
        // Verifica se o novo código informado já pertence a OUTRO produto no banco (codigoExistente.id !== id)
        
        const codigoExistente = await Produto.findOne({ where: { codigo: dadosAtualizados.codigo } })
        if (codigoExistente && codigoExistente.id !== id) {
            return res.status(409).json({ "mensagem": "Código de produto já cadastrado." })
        }

        // Atualiza os dados do registro no banco e retorna status 200 OK
        await produto.update(dadosAtualizados)
        return res.status(200).json(produto)

    } catch (erro) {
        return res.status(500).json({ "mensagem": "Erro ao atualizar produto." })
    }
}
// 3. LISTAR PRODUTOS (GET /produtos)

export async function listarProduto(req, res) {
    try {
        // Busca todos os produtos do banco ordenados por ID em ordem crescente (ASC)
        const produtos = await Produto.findAll({
            order: [['id', 'ASC']]
        })
        return res.status(200).json(produtos)
    } catch (erro) {
        return res.status(500).json({ "mensagem": "Erro ao listar produtos." })
    }
}


// 4. BUSCAR PRODUTO POR ID (GET /produtos/:id)

export async function buscarPorId(req, res) {
    const id = Number(req.params.id)

    // Validação do ID informado na URL (retorna 400 se for texto, 0, negativo ou decimal)
    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ "mensagem": "ID inválido." })
    }

    try {
        const produto = await Produto.findByPk(id)

        // Se o ID for válido mas não existir no banco, retorna 404 Not Found
        if (!produto) {
            return res.status(404).json({ "mensagem": "Produto não encontrado." })
        }

        return res.status(200).json(produto)
    } catch (erro) {
        return res.status(500).json({ "mensagem": "Erro ao buscar produto." })
    }
}

// 5. EXCLUIR PRODUTO (DELETE /produtos/:id)
export async function excluirProduto(req, res) {
    const id = Number(req.params.id)

    // Validação do ID informado na URL
    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ "mensagem": "ID inválido." })
    }

    try {
        const produto = await Produto.findByPk(id)

        // Retorna 404 se o produto não for encontrado
        if (!produto) {
            return res.status(404).json({ "mensagem": "Produto não encontrado." })
        }

        // Apaga o registro do banco de dados e retorna 204 No Content (sem corpo)
        await produto.destroy()
        return res.status(204).end()

    } catch (erro) {
        // NOTA - REGRA DE EXCLUSÃO DE HISTÓRICO:
        // Se houver uma Chave Estrangeira (FK) ligando este produto a expedições no banco,
        // o Sequelize lança 'SequelizeForeignKeyConstraintError' e nós retornamos 409 Conflict
        if (erro.name === 'SequelizeForeignKeyConstraintError') {
            return res.status(409).json({ "mensagem": "Produtos com histórico de expedições não podem ser excluídos." })
        }
        return res.status(500).json({ "mensagem": "Erro ao excluir produto." })
    }
}