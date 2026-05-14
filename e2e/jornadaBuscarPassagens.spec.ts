import {test} from "./page-objects/PaginaPrincipal";

test.describe("Busca de passagens", () => {
    test("Deve buscar por passagem somente de ida", async ({ paginaPrincipal }) => {   
        
        await paginaPrincipal.visitar();
        await paginaPrincipal.definirSomenteIda();

        await paginaPrincipal.abrirModalPassageiros();
        await paginaPrincipal.definirPassageirosAdultos(2);
        await paginaPrincipal.definirPassageirosCriancas(1);
        await paginaPrincipal.definirPassageirosBebes(1);
        await paginaPrincipal.fecharModalPassageiros();

        await paginaPrincipal.definirOrigemEDestino("Minas Gerais", "Rio de Janeiro");
        
        const dataIda = new Date(); // armazenamos a data de ida em uma variável
        await paginaPrincipal.definirDataIda(dataIda); // usamos a variável

        await paginaPrincipal.buscarPassagens();
   
        await paginaPrincipal.estaMostrandoPassagem("Somente ida", "Minas Gerais", "Rio de Janeiro", dataIda);
    });
});