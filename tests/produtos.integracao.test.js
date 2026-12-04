import { expect, it, beforeAll, afterAll, beforeEach } from 'vitest'
import request from 'supertest'
import { app } from '../app.js'
import { sequelize } from '../database.js';
import { Produto } from '../models/Produto.js';

if (process.env.DB_NAME !== 'controle_expedicao_teste') {
    throw new Error('Use o banco de testes.');
}

beforeAll(async () => {
    await sequelize.sync();
});

afterAll(async () => {
    await Produto.destroy({
        where: {}
    });
    await sequelize.close();
});


beforeEach(async () => {
    await Produto.destroy({
        where: {}
    });
});





//Teste de integração com MySQL para confirmar que foi gravado no SQL
//cadastra e busca o produto pelo ID para confirmar que foi gravado 
it('Teste de integração - grava um produto no banco', async () => {
    await sequelize.sync();

    //ARRANGE
    const produto = {
        nome: 'Rolamento',
        codigo: 'TESTE-CAD-001',
        estoque: 10,
        estoqueMinimo: 0
    }
    //ACT
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    //ASSERT
    expect(resposta.status).toBe(201);

    const salvo = await Produto.findByPk(resposta.body.id);
    expect(salvo).not.toBeNull();
    expect(salvo.codigo).toBe(produto.codigo);
    expect(salvo.estoque).toBe(produto.estoque);
})

//POST

//====================================
// TESTE NOME
//====================================
it(
    'POST/ produtos retorna 400 quando o nome está ausente',
    async function () {
        //ARRANGE
        const produto = {

            codigo: 'ROL-002',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Nome é obrigatório e deve ter no máximo 255 caracteres.'
        );
    }
);

it(
    'POST/ produtos retorna 400 quando o nome está vazio',
    async function () {
        //ARRANGE
        const produto = {
            nome: '',
            codigo: 'ROL-002',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Nome é obrigatório e deve ter no máximo 255 caracteres.'
        );
    }
);

it(
    'POST/ produtos retorna 400 quando o nome está com espaços',
    async function () {
        //ARRANGE
        const produto = {
            nome: '     ',
            codigo: 'ROL-002',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Nome é obrigatório e deve ter no máximo 255 caracteres.'
        );
    }
);

it(
    'POST/ produtos retorna 400 quando o nome extrapola 255 caracteres',
    async function () {
        //ARRANGE
        const produto = {
            nome: '  ' + 'A'.repeat(256) + ' ',
            codigo: 'ROL-002',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Nome é obrigatório e deve ter no máximo 255 caracteres.'
        );
    }
);

it(
    'POST/ produtos retorna 201 quando o nome é válido e não extrapola 255 caracteres',
    async function () {
        //ARRANGE
        const produto = {
            nome: '  ' + 'A'.repeat(255) + ' ',
            codigo: 'ROL-002',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(201);

    }
);

it(
    'POST/ produtos retorna 400 quando o nome tem tipo incorreto',
    async function () {
        //ARRANGE
        const produto = {
            nome: 10,
            codigo: 'ROL-002',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Nome é obrigatório e deve ter no máximo 255 caracteres.'
        );
    }
);

//=============================
// TESTE CÓDIGO
//=============================


it(
    'POST/ produtos retorna 400 quando o código está ausente',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',

            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Código é obrigatório e deve ter no máximo 255 caracteres.'
        );
    }
);

it(
    'POST/ produtos retorna 400 quando o código está vazio',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: '',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Código é obrigatório e deve ter no máximo 255 caracteres.'
        );
    }
);


it(
    'POST/ produtos retorna 400 quando o código está com espaços',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: '      ',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Código é obrigatório e deve ter no máximo 255 caracteres.'
        );
    }
);

it(
    'POST/ produtos retorna 400 quando o código extrapola 255 caracteres',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: '  ' + 'A'.repeat(256) + ' ',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Código é obrigatório e deve ter no máximo 255 caracteres.'
        );
    }
);

it(
    'POST/ produtos retorna 201 quando o código é válido e não extrapola 255 caracteres',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: '  ' + 'A'.repeat(255) + ' ',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(201);


    }
);

it(
    'POST/ produtos retorna 400 quando o código tem tipo incorreto',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: 10,
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Código é obrigatório e deve ter no máximo 255 caracteres.'
        );
    }
);

it(
    'POST/ produtos retorna 409 quando o código é repetido',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: 'TESTE-CAD-001',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        await request(app)
            .post('/produtos')
            .send(produto);

        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(409);
        expect(resposta.body.mensagem).toBe(
            'Código de produto já cadastrado.'
        );
    }
);

//=================================
//TESTE DESCRIÇÃO 
//=================================

it(
    'POST/ produtos retorna 201 quando DESCRIÇÃO não é preenchida(opcional)',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: 'ROL-001',
            estoque: 10,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(201);

    }
);

it(
    'POST/ produtos retorna 400 quando DESCRIÇÃO não é preenchida com o tipo correto',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: 'ROL-001',
            descricao: 10,
            estoque: 10,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);


        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Descrição deve ser do tipo texto e ter no máximo 255 caracteres.'
        );
    }
);

it(
    'POST/ produtos retorna 201 quando a descrição é válido e não extrapola 255 caracteres',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: 'ROL-001',
            descricao: '  ' + 'A'.repeat(240) + ' ',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(201);


    }
);
it(
    'POST/ produtos retorna 400 quando a descrição extrapola 255 caracteres',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: 'ROL-001',
            descricao: '  ' + 'A'.repeat(256) + ' ',
            estoque: 5,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Descrição deve ser do tipo texto e ter no máximo 255 caracteres.'
        );

    }
);

//=========================
// TESTE ESTOQUE
//=========================

it(
    'POST/ produtos retorna 400 quando o estoque está ausente',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: 'ROL-001',

            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Informe um estoque inteiro maior ou igual a zero.'
        );
    }
);

it(
    'POST/ produtos retorna 400 quando o estoque tem valor fracionário',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: 'ROL-001',
            estoque: 1.6,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Informe um estoque inteiro maior ou igual a zero.'
        );
    }
);


it(
    'POST/ produtos retorna 400 quando o estoque tem valor não numérico',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: 'ROL-001',
            estoque: 'Ana',
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Informe um estoque inteiro maior ou igual a zero.'
        );
    }
);

it(
    'POST/ produtos retorna 400 quando o estoque é negativo',
    async function () {
        //ARRANGE
        const produto = {
            nome: 'Rolamento',
            codigo: 'ROL-001',
            estoque: -1,
            estoqueMinimo: 0
        }
        //ACT
        const resposta = await request(app)
            .post('/produtos')
            .send(produto);

        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'Informe um estoque inteiro maior ou igual a zero.'
        );
    }
);

//==============================
// GET
//=============================

it('GET/ lista um array sem produtos', async () => {

    //Act
    const resposta = await request(app).get('/produtos');

    //Assert
    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual([]);

});

it('GET/ lista produtos em ordem de ID', async () => {

    //Arrange
    const primeiro = await Produto.create({

        nome: 'Rolamento',
        codigo: 'ROL-002',
        estoque: 8,
        estoqueMinimo: 2
    });

    const segundo = await Produto.create({

        nome: 'Parafuso',
        codigo: 'ROL-003',
        estoque: 10,
        estoqueMinimo: 5
    });

    //Act
    const resposta = await request(app).get('/produtos');

    //Assert

    expect(resposta.status).toBe(200);
    expect(Array.isArray(resposta.body)).toBe(true);
    expect(resposta.body).toHaveLength(2);
    expect(resposta.body[0].id).toBe(primeiro.id);
    expect(resposta.body[1].id).toBe(segundo.id);

})

it('GET/ lista um array sem produtos', async () => {

    //Act
    const resposta = await request(app).get('/produtos');

    //Assert
    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual([]);

});

it('GET/ Retorna 404 para um produto que não existe', async () => {

    //Arrange
    const produto = await Produto.create({

        nome: 'Porca',
        codigo: 'TESTE-BUSCA 02',
        estoque: 8,
        estoqueMinimo: 2
    });
    await produto.destroy();

    //Act
    const resposta = await request(app)
        .get(`/produtos/${produto.id}`);// concatenação

    //Assert

    expect(resposta.status).toBe(404);

});

it('GET/ Retorna 400 para um ID inválido', async () => {

    //Act
    const resposta = await request(app)
        .get('/produtos/abc');

    //Assert

    expect(resposta.status).toBe(400);

});
//==============================
//PUT
//==============================

it('PUT/ Atualiza os dados de um produto', async () => {

    //Arrange
    const produto = await Produto.create({

        nome: 'Rolamento',
        codigo: 'TESTE-PUT-01',
        estoque: 10,
        estoqueMinimo: 2
    });

    const dados = {

        nome: 'Rolamento Reforçado',
        codigo: 'TESTE-PUT-01-NOVO',
        descricao: 'Modelo rsforçado',
        estoqueMinimo: 4
    };

    //Act
    const resposta = await request(app).
        put(`/produtos/${produto.id}`)
        .send(dados);

    //Assert

    expect(resposta.status).toBe(200);
    const salvo = await Produto.findByPk(produto.id);
    expect(salvo).not.toBeNull();
    expect(salvo.nome).toBe(dados.nome);
    expect(salvo.codigo).toBe(dados.codigo);
    expect(salvo.descricao).toBe(dados.descricao);
    expect(salvo.estoqueMinimo).toBe(dados.estoqueMinimo);
    expect(salvo.estoque).toBe(10);


});

//=============================
//DELETE
//=============================

it('DELETE/ Exclui um produto existente', async () => {
//Arrange
const produto = await Produto.create({
    nome: 'Anel',
    codigo: 'TESTE-DEl-01',
    estoque: 5,
    estoqueMinimo: 1
});

//Act
const resposta = await request(app).delete(`/produtos/${produto.id}`);
   
//Assert

expect(resposta.status).toBe(204);
expect(resposta.text).toBe('');
const salvo = await Produto.findByPk(produto.id);
expect(salvo).toBeNull();

});