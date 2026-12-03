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
    it ('Teste de integração - grava um produto no banco', async()=>{
        await sequelize.sync();

        //ARRANGE
        const produto = {
            nome:'Rolamento',
            codigo:'TESTE-CAD-001',
            estoque: 10,
            estoqueMinimo:0
        }
        //ACT
        const resposta = await request(app)
        .post('/produtos')
        .send (produto);

        //ASSERT
        expect( resposta.status).toBe(201);

        const salvo = await Produto.findByPk(resposta.body.id);
        expect(salvo).not.toBeNull();
        expect(salvo.codigo).toBe(produto.codigo);
        expect(salvo.estoque).toBe(produto.estoque);
    })
        

//====================================
// TESTE NOME
//====================================
    it(
        'POST/ produtos retorna 400 quando o nome está ausente',
        async function () {
            //ARRANGE
            const produto={
                
                codigo:'ROL-002',
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome:'',
                codigo:'ROL-002',
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome:'     ',
                codigo:'ROL-002',
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome:'  ' + 'A'. repeat(256) + ' ', 
                codigo:'ROL-002',
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome:'  ' + 'A'. repeat(255) + ' ', 
                codigo:'ROL-002',
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome: 10,
                codigo:'ROL-002',
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome:'Rolamento',
               
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome:'Rolamento',
                codigo:'',
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome:'Rolamento',
                codigo:'      ',
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome:'Rolamento',
                codigo:'  ' + 'A'. repeat(256) + ' ', 
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome:'Rolamento',
                codigo:'  ' + 'A'. repeat(255) + ' ', 
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome: 'Rolamento',
                codigo: 10,
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome: 'Rolamento',
                codigo: 'TESTE-CAD-001',
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome:'Rolamento',
                codigo:'ROL-001',
                estoque: 10,
                estoqueMinimo:0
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
        'POST/ produtos retorna 400 quando DESCRIÇÃO não é preenchida tipo correto',
        async function () {
            //ARRANGE
            const produto={
                nome:'Rolamento',
                codigo:'ROL-001',
                descricao: 10,
                estoque: 10,
                estoqueMinimo:0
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
            const produto={
                nome:'Rolamento',
                codigo: 'ROL-001',
                descricao: '  ' + 'A'. repeat(240) + ' ', 
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome:'Rolamento',
                codigo: 'ROL-001',
                descricao: '  ' + 'A'. repeat(256) + ' ', 
                estoque: 5,
                estoqueMinimo:0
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
            const produto={
                nome:'Rolamento',
                codigo:'ROL-001',
                
                estoqueMinimo:0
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
            const produto={
                nome:'Rolamento',
                codigo:'ROL-001',
                estoque: 1.6,
                estoqueMinimo:0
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
            const produto={
                nome:'Rolamento',
                codigo:'ROL-001',
                estoque: 'Ana',
                estoqueMinimo:0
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
            const produto={
                nome:'Rolamento',
                codigo:'ROL-001',
                estoque: -1,
                estoqueMinimo:0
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

   