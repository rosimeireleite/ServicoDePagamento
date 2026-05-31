const assert = require('assert');
const ServicoDePagamento = require('../src/ServicoDePagamento');

describe('ServicoDePagamento', function () {
  it('deve realizar um pagamento com categoria cara quando valor for maior que 100', function () {
    const servico = new ServicoDePagamento();

    servico.pagar('0987-7656-3475', 'Samar', 156.87);

    const ultimoPagamento = servico.consultarUltimoPagamento();

    assert.strictEqual(ultimoPagamento.codigoBarras, '0987-7656-3475');
    assert.strictEqual(ultimoPagamento.empresa, 'Samar');
    assert.strictEqual(ultimoPagamento.valor, 156.87);
    assert.strictEqual(ultimoPagamento.categoria, 'cara');
  });

  it('deve realizar um pagamento com categoria padrão quando valor for menor ou igual a 100', function () {
    const servico = new ServicoDePagamento();

    servico.pagar('1234-5678-9999', 'Light', 80);

    const ultimoPagamento = servico.consultarUltimoPagamento();

    assert.strictEqual(ultimoPagamento.categoria, 'padrão');
  });

  it('deve consultar o último pagamento realizado', function () {
    const servico = new ServicoDePagamento();

    servico.pagar('1111', 'Empresa A', 50);
    servico.pagar('2222', 'Empresa B', 200);

    const ultimoPagamento = servico.consultarUltimoPagamento();

    assert.strictEqual(ultimoPagamento.codigoBarras, '2222');
    assert.strictEqual(ultimoPagamento.empresa, 'Empresa B');
    assert.strictEqual(ultimoPagamento.valor, 200);
    assert.strictEqual(ultimoPagamento.categoria, 'cara');
  });
});