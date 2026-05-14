import { test } from "./page-objects/PaginaLogin";

test.describe("Fazer login", () => {
  test("Deve fazer login com sucesso", async ({ paginaLogin }) => {
    await paginaLogin.fazerLogin("testedovoltane@gmail.com", "123456");
    await paginaLogin.loginComSucesso();
    });

    test('Deve mostrar mensagem de erro ao tentar fazer login com credenciais inválidas', async ({ paginaLogin }) => {
      await paginaLogin.fazerLogin("testesdomendonco@gmail.com", "123456"); 
      await paginaLogin.mostrarMensagemErro("Você não está autorizado a acessar este recurso");
    });        
});