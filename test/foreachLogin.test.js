/**
 * @file Testes unitários da função validarLogin
 * @author Ismael
 * @date 2026-05-08
 */

import {validarLogin} from '../src/foreachLogin.js';
import {validarLogin01} from '../src/foreachLogin.js';
import {validarLogin02} from '../src/foreachLogin.js';
import assert from 'node:assert';

describe('Testando Funções de Gestão de Login', function() {
    it('Validar que entro um login válido', function() {
        // Arrange
        const email = 'carlos.lima@email.com';
        const password = 'CarLos@99X';

        // Act
        const retornoDaFuncao = validarLogin(email, password);

        // Assert
        assert.equal(retornoDaFuncao, 'Logado com sucesso');
    });

    it('Validar que entro um usuáro inexistente', function() {
        // Arrange
        const email = 'usuario.inexistente@email.com';
        const password = 'SenhaIncorreta';

        // Act
        const retornoDaFuncao = validarLogin(email, password);

        // Assert
        assert.equal(retornoDaFuncao, 'Usuário não encontrado');
    });
    
    it('Validar que entro uma senha incorreta (case sensitive) para o usuário existente', function() {
        // Arrange
        const email = 'maria.souza@email.com';
        const password = 'senhaForte#7';

        // Act
        const retornoDaFuncao = validarLogin(email, password);

        // Act & Assert
         assert.equal(retornoDaFuncao, 'Usuário não encontrado');
    });

    it('Validar que email existente com senha inválida retorna credenciais inválidas', function() {
        // Arrange
        const email = 'joao.silva@email.com';
        const password = 'SenhaErrada!99';

        // Act
        const retornoDaFuncao = validarLogin(email, password);

        // Assert
        assert.equal(retornoDaFuncao, 'Usuário não encontrado');
    });

    it('Validar que email existente com senha vazia retorna credenciais inválidas', function() {
        // Arrange
        const email = 'joao.silva@email.com';
        const password = '';

        // Act
        const retornoDaFuncao = validarLogin(email, password);

        // Assert
        assert.equal(retornoDaFuncao, 'Usuário não encontrado');
    });

    it('Validar que email e senha vazios retornam usuário não encontrado', function() {
        // Arrange
        const email = '';
        const password = '';

        // Act
        const retornoDaFuncao = validarLogin(email, password);

        // Assert
        assert.equal(retornoDaFuncao, 'Usuário não encontrado');
    });

    it('Validar que email e senha nulos retornam usuário não encontrado', function() {
        // Arrange
        const email = null;
        const password = null;

        // Act
        const retornoDaFuncao = validarLogin(email, password);

        // Assert
        assert.equal(retornoDaFuncao, 'Usuário não encontrado');
    });
});