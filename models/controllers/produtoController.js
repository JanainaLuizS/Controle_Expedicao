import { Produto } from "../models/Produto.js";

export async function cadastrarProduto(req, res) {
    const produto = {
        nome: req.body.nome,
        codigo: req.body.codigo,
        descricao: req.body.descricao,
        estoque: req.body.estoque,
        estoqueMinimo: req.body.estoqueMinimo
    }

    // Validação do nome
    if (!produto.nome || typeof produto.nome !== "string" || !produto.nome.trim()) {
        return res.status(400).json({ "mensagem": "Nome é obrigatório" })
    }

    // Validação do código
    if (!produto.codigo || typeof produto.codigo !== "string" || !produto.codigo.trim()) {
        return res.status(400).json({ "mensagem": "Código é obrigatório" })
    }

    // Validação do estoque (obrigatório, número inteiro >= 0)
    if (typeof produto.estoque !== "number" || !Number.isInteger(produto.estoque) || produto.estoque < 0) {
        return res.status(400).json({ "mensagem": "Estoque deve ser um número inteiro maior ou igual a zero" })
    }

    // Validação do estoque mínimo (obrigatório, número inteiro >= 0)
    if (typeof produto.estoqueMinimo !== "number" || !Number.isInteger(produto.estoqueMinimo) || produto.estoqueMinimo < 0) {
        return res.status(400).json({ "mensagem": "Estoque mínimo deve ser um número inteiro maior ou igual a zero" })
    }

    // Tratamento de descrição opcional / null
    produto.nome = produto.nome.trim()
    produto.codigo = produto.codigo.trim()
    produto.descricao = produto.descricao ? produto.descricao.trim() : null

    try {
        // Validação de código duplicado (409 Conflict)
        const codigoExistente = await Produto.findOne({ where: { codigo: produto.codigo } })
        if (codigoExistente) {
            return res.status(409).json({ "mensagem": "Código já cadastrado" })
        }

        const produtoCadastrado = await Produto.create(produto)
        res.status(201).json(produtoCadastrado)
    } catch (erro) {
        res.status(500).send("Erro ao cadastrar produto")
    }
}

export async function atualizarProduto(req, res) {
    const id = Number(req.params.id)

    // Validação de ID inválido (abc, 0, negativo ou decimal)
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ "mensagem": "ID inválido" })
    }

    const dadosAtualizados = {
        nome: req.body.nome,
        codigo: req.body.codigo,
        descricao: req.body.descricao,
        estoque: req.body.estoque,
        estoqueMinimo: req.body.estoqueMinimo
    }

    // Validação dos campos obrigatórios na atualização
    if (!dadosAtualizados.nome || typeof dadosAtualizados.nome !== "string" || !dadosAtualizados.nome.trim()) {
        return res.status(400).json({ "mensagem": "Nome é obrigatório" })
    }

    if (!dadosAtualizados.codigo || typeof dadosAtualizados.codigo !== "string" || !dadosAtualizados.codigo.trim()) {
        return res.status(400).json({ "mensagem": "Código é obrigatório" })
    }

    if (typeof dadosAtualizados.estoqueMinimo !== "number" || !Number.isInteger(dadosAtualizados.estoqueMinimo) || dadosAtualizados.estoqueMinimo < 0) {
        return res.status(400).json({ "mensagem": "Estoque mínimo deve ser um número inteiro válido" })
    }

    if (dadosAtualizados.estoque !== undefined && (typeof dadosAtualizados.estoque !== "number" || !Number.isInteger(dadosAtualizados.estoque) || dadosAtualizados.estoque < 0)) {
        return res.status(400).json({ "mensagem": "Estoque deve ser um número inteiro válido" })
    }

    dadosAtualizados.nome = dadosAtualizados.nome.trim()
    dadosAtualizados.codigo = dadosAtualizados.codigo.trim()

    try {
        const produto = await Produto.findByPk(id)

        if (!produto) {
            return res.status(404).json({ "mensagem": "Produto não encontrado" })
        }

        await produto.update(dadosAtualizados)
        res.status(200).json(produto)

    } catch (erro) {
        res.status(500).send("Erro ao atualizar produtos")
    }
}

export async function listarProduto(req, res) {
    try {
        // Ordena pela última criação (ordem decrescente de criação)
        const produtos = await Produto.findAll({
            order: [['createdAt', 'DESC']]
        })
        res.status(200).json(produtos)
    } catch (erro) {
        res.status(500).send("Erro ao listar produtos")
    }
}

export async function buscarPorId(req, res) {
    const id = Number(req.params.id)

    // ID inválido retorna 400
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ "mensagem": "ID inválido" })
    }

    try {
        const produto = await Produto.findByPk(id)

        if (!produto) {
            return res.status(404).json({ "mensagem": "Produto não encontrado" })
        }

        res.status(200).json(produto)
    } catch (erro) {
        res.status(500).send("Erro ao buscar produto por ID")
    }
}

export async function excluirProduto(req, res) {
    const id = Number(req.params.id)

    // ID inválido retorna 400
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ "mensagem": "ID inválido" })
    }

    try {
        const produto = await Produto.findByPk(id)

        if (!produto) {
            return res.status(404).json({ "mensagem": "Produto não encontrado" })
        }

        await produto.destroy()
        res.status(204).send()

    } catch (erro) {
        // Se houver histórico de expedições vinculado no banco (erro de Chave Estrangeira), retorna 409
        if (erro.name === 'SequelizeForeignKeyConstraintError') {
            return res.status(409).json({ "mensagem": "Produto possui histórico de expedições e não pode ser excluído" })
        }
        res.status(500).send("Erro ao excluir produtos")
    }
}