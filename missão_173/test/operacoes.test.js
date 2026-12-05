const calcularAcrescimo  = require('../src/operacoes.js').calcularAcrescimo;

describe('Testes da função calcularAcrescimo', () => {

    // Teste 1: verifica o acréscimo de 10%
    test('deve calcular um acréscimo de 10%', () => {
        expect(calcularAcrescimo(100, 10)).toBe(110);
    });

    // Teste 2: verifica o acréscimo de 50%
    test('deve calcular um acréscimo de 50%', () => {
        expect(calcularAcrescimo(200, 50)).toBe(300);
    });

    // Teste 3: verifica quando o percentual é zero
    test('deve retornar o valor original quando o percentual for 0', () => {
        expect(calcularAcrescimo(100, 0)).toBe(100);
    });

    // Teste 4: verifica se apresenta erro quando o valor é zero
    test('deve apresentar erro quando o valor for zero', () => {
        expect(() => calcularAcrescimo(0, 10)).toThrow('Dados inválidos');
    });

});

const  classificarDesempenho  = require('../src/operacoes.js').classificarDesempenho;


describe('Testes de classificação', () => {

    // Verifica se uma nota 9.5 retorna "Excelente"
    test('nota excelente', () => {
        expect(classificarDesempenho(9.5)).toBe('Excelente');
    });

    // Verifica se uma nota 8 retorna "Bom"
    test('nota boa', () => {
        expect(classificarDesempenho(8)).toBe('Bom');
    });
    // Verifica se uma nota 6 retorna "Regular"
    test('nota regular', () => {
        expect(classificarDesempenho(6)).toBe('Regular');
    });
    // verifica se a nota 4 retorna insuficiente
    test('nota insuficiente', () => {
        expect(classificarDesempenho(4)).toBe('Insuficiente');
    });
    // verifica se uma nota invalida (maior q 10) retorna um erro
    test('nota inválida', () => {
        expect(() => classificarDesempenho(11))
        .toThrow('Nota inválida');
    });

});
const validarJogador = require('../src/operacoes.js').validarJogador; 
describe('Testes de validação de jogador', () => {
    // passa um jogador valido e espera que retorne true
    test('deve retornar true para jogador válido', () => {
        expect(validarJogador("João", 25, 100)).toBe(true);
    });
    //retorna false para jogador com nome vazio
    test('deve retornar false para jogador com nome vazio', () => {
        expect(validarJogador("", 25, 100)).toBe(false);
    });
    //retorna false para usuario apenas com espaços  validação de nome
    test('deve retornar false para jogador com nome apenas com espaços', () => {
        expect(validarJogador("   ", 25, 100)).toBe(false);
    });
    //retorna false para jogador com idade menor que 13
    test('deve retornar false para jogador com idade menor que 13', () => {
        expect(validarJogador("João", 12, 100)).toBe(false);
    });
    //retorna false para jogador com idade maior que 80
    test('deve retornar false para jogador com idade maior que 80', () => {
        expect(validarJogador("João", 81, 100)).toBe(false);
    });
    //retorna false para jogador com pontuação negativa
    test('deve retornar false para jogador com pontuação negativa', () => {
        expect(validarJogador("João", 25, -10)).toBe(false);
    });
    //retorna true para jogador com idade 13 e pontuação 0
    test('deve retornar true para pontuação 0', () => {
        expect(validarJogador("João", 25, 0)).toBe(true);
    });
    //retorna true para jogador com idade minima 13
    test('deve retornar true para idade 13', () => {
        expect(validarJogador("João", 13, 100)).toBe(true);
    });
    //retorna true para jogador com idade maxima 80
    test('deve retornar true para idade 80', () => {
        expect(validarJogador("João", 80, 100)).toBe(true);
    });

});

describe("Desafio 5 - converterRealParaDolar", () => {
    test("caso 1: 100 reais a 5 = 20", () => {
        expect(converterRealParaDolar(100, 5)).toBe(20);
    });
    test("caso 2: 250 reais a 5 = 50", () => {
        expect(converterRealParaDolar(250, 5)).toBe(50);
    });
    test("caso 3: 0 reais = 0", () => {
        expect(converterRealParaDolar(0, 5)).toBe(0);
    });
    test("caso 4: 100 reais a 4 = 25", () => {
        expect(converterRealParaDolar(100, 4)).toBe(25);
    });
    test("caso 5: valor em string lança erro", () => {
        expect(() => converterRealParaDolar("100", 5)).toThrow("Os valores devem ser numéricos");
    });
    test("caso 6: cotação em string lança erro", () => {
        expect(() => converterRealParaDolar(100, "5")).toThrow("Os valores devem ser numéricos");
    });
    test("caso 7: valor negativo lança erro", () => {
        expect(() => converterRealParaDolar(-50, 5)).toThrow("Valores inválidos");
    });
    test("caso 8: cotação zero lança erro", () => {
        expect(() => converterRealParaDolar(100, 0)).toThrow("Valores inválidos");
    });
});

describe("Desafio 6 - calcularPedido", () => {
    test("A: deve calcular o valor total corretamente", () => {
        expect(calcularPedido(4, 20)).toBe(80);
    });
    test("B: deve retornar zero quando o preço for zero", () => {
        expect(calcularPedido(3, 0)).toBe(0);
    });
    test("C: deve lançar erro quando a quantidade for zero", () => {
        expect(() => calcularPedido(0, 10)).toThrow("Dados inválidos");
    });
    // D original (FALHA): expect(calcularPedido(2, -5)).toBe(-10);
    // D corrigido: a função rejeita preço negativo
    test("D (corrigido): deve lançar erro quando o preço for negativo", () => {
        expect(() => calcularPedido(2, -5)).toThrow("Dados inválidos");
    });
});

describe("Desafio 7 - validarTamanhoSenha", () => {
    test("A: deve aceitar senha com 6 caracteres", () => {
        expect(validarTamanhoSenha("abc123")).toBe(true);
    });
    test("B: deve rejeitar senha com 5 caracteres", () => {
        expect(validarTamanhoSenha("abc12")).toBe(false);
    });
    // C original (FALHA): esperava false para 12 caracteres
    // C corrigido: 12 é o limite máximo permitido
    test("C (corrigido): deve aceitar senha com 12 caracteres", () => {
        expect(validarTamanhoSenha("abc123456789")).toBe(true);
    });
    test("D: deve aceitar senha com 10 caracteres", () => {
        expect(validarTamanhoSenha("abc1234567")).toBe(true);
    });
    test("E: deve rejeitar senha com 13 caracteres", () => {
        expect(validarTamanhoSenha("abc1234567890")).toBe(false);
    });
    // Testes extras (item d)
    test("extra 1: deve rejeitar senha vazia", () => {
        expect(validarTamanhoSenha("")).toBe(false);
    });
    test("extra 2: deve aceitar senha apenas com letras minúsculas (só o tamanho importa)", () => {
        expect(validarTamanhoSenha("aaaaaa")).toBe(true);
    });
});

describe("Desafio 8 - verificarDisponibilidade", () => {
    test("A: deve autorizar retirada quando há estoque suficiente", () => {
        expect(verificarDisponibilidade(20, 5)).toBe("Retirada autorizada");
    });
    test("B: deve informar estoque insuficiente", () => {
        expect(verificarDisponibilidade(5, 10)).toBe("Estoque insuficiente");
    });
    test("C: deve autorizar retirada de toda a quantidade disponível", () => {
        expect(verificarDisponibilidade(10, 10)).toBe("Retirada autorizada");
    });
    // D original (FALHA): esperava "Estoque insuficiente" para quantidade 0
    // D corrigido: quantidade 0 é inválida e lança erro
    test("D (corrigido): deve lançar erro para quantidade zero", () => {
        expect(() => verificarDisponibilidade(10, 0)).toThrow("Quantidade inválida");
    });
    test("E: deve lançar erro para estoque negativo", () => {
        expect(() => verificarDisponibilidade(-5, 2)).toThrow("Estoque inválido");
    });
    test("F: deve lançar erro para quantidade negativa", () => {
        expect(() => verificarDisponibilidade(10, -3)).toThrow("Quantidade inválida");
    });
});

describe("Desafio 9 - calcularMediaFinal", () => {
    test("1: deve calcular a média corretamente", () => {
        expect(calcularMediaFinal(6, 8)).toBe(7);
    });
    test("2: deve retornar média máxima", () => {
        expect(calcularMediaFinal(10, 10)).toBe(10);
    });
    test("3: deve calcular média com nota zero", () => {
        expect(calcularMediaFinal(0, 8)).toBe(4);
    });
    test("4: deve rejeitar nota negativa", () => {
        expect(() => calcularMediaFinal(-2, 8)).toThrow("Notas inválidas");
    });
    test("5: deve rejeitar nota superior a 10", () => {
        expect(() => calcularMediaFinal(8, 12)).toThrow("Notas inválidas");
    });
    // Testes extras (item b)
    test("extra 1: deve calcular média com duas notas zero", () => {
        expect(calcularMediaFinal(0, 0)).toBe(0);
    });
    test("extra 2: deve calcular média com resultado decimal", () => {
        expect(calcularMediaFinal(7, 8)).toBe(7.5);
    });
    test("extra 3: deve rejeitar segunda nota negativa", () => {
        expect(() => calcularMediaFinal(5, -1)).toThrow("Notas inválidas");
    });
});