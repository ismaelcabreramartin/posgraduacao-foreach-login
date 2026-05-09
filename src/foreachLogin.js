/**
 * @file Testes unitários da função validarLogin
 * @author Ismael
 * @date 2026-05-08
 */

const dadosLogin = [
    {
        'email': 'user@example.com',
        'password': 'Password123',
        'nome': 'User'
    },
    {
        'email': 'joao.silva@email.com',
        'password': 'Abc@2024',
        'nome': 'Joao Silva'
    },
    {
        'email': 'maria.souza@email.com',
        'password': 'SenhaForte#7',
        'nome': 'Maria Souza'
    },
    {
        'email': 'carlos.lima@email.com',
        'password': 'CarLos@99X',
        'nome': 'Carlos Lima'
    },
    {
        'email': 'ana.oliveira@email.com',
        'password': 'AnaOliv#2023',
        'nome': 'Ana Oliveira'
    }
]

/*
Preciso de uma função capaz de receber duas entradas: Login e Senha. 
Ela deverá navegar em um lista pre-existente, com 3 usuários e então retornar 
o texto “Logado com sucesso.”, caso exista um usuário com login e senha iguais aos informados. 
Caso não exista um usuário com login e senha informados, uma mensagem dizendo “Usuário não encontrado.” 
deverá ser exibida.

1. Entradas: (O que é informado)
 - Login
 - Senha

2. Regras: (Regras quanto ao que foi informado, não são regras de negócio)
  - Login e Senha são alfanuméricos

3. Processamento: (Como o computador deve tomar decisões)
 - Se ao percorrer a lista, encontrar um usuário com login e senha iguais aos informados  retornar "Logado com sucesso."
 - Se nenhum usuário corresponder após percorrer toda a lista retornar "Usuário não encontrado."

4. Saídas: (O que o computador deve trazer como resposta)
 - "Logado com sucesso." ou "Usuário não encontrado."

*/

export function validarLogin(email, password) {

    let resultado = 'Usuário não encontrado';

    dadosLogin.some(function (login) {

        if (login.email == email && login.password == password) {
                resultado = 'Logado com sucesso';
                return true; // Encerra a iteração
            } else {
                resultado = 'Usuário não encontrado';
            }
    });

    console.log('Valor retornado:', resultado);
    return resultado;
}

export function validarLogin01(email, password) {

    for (let login of dadosLogin) {

        if (login.email == email && login.password == password) {
                return 'Logado com sucesso';
            } 
    }

    return 'Usuário não encontrado';
}

export function validarLogin02(email, password) {

    let resultado = 'Usuário não encontrado';

    dadosLogin.forEach(function (login) {

        if (login.email == email && login.password == password) {
                resultado = 'Logado com sucesso';
            }
    });

    return resultado;
}