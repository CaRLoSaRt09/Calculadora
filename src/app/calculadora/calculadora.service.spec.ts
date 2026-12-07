import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  const s = new CalculadoraService();

  it('opera', () => {
    expect(s.calcular(2, '+', 3)).toBe(5);
    expect(s.calcular(2, '−', 3)).toBe(-1);
    expect(s.calcular(2, '×', 3)).toBe(6);
    expect(s.calcular(6, '÷', 3)).toBe(2);
    expect(s.calcular(0.1, '+', 0.2)).toBe(0.3);
  });

  it('rechaza la división entre cero', () => {
    expect(() => s.calcular(5, '÷', 0)).toThrow('No se puede dividir entre cero');
  });
});
