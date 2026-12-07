import { Injectable } from '@angular/core';

export type Operador = '+' | '−' | '×' | '÷';

@Injectable({ providedIn: 'root' })
export class CalculadoraService {
  calcular(a: number, op: Operador, b: number): number {
    if (op === '÷' && b === 0) throw new Error('No se puede dividir entre cero');
    const r = { '+': a + b, '−': a - b, '×': a * b, '÷': a / b }[op];
    // ponytail: 12 dígitos significativos tapan el ruido de coma flotante (0.1 + 0.2 → 0.3)
    return parseFloat(r.toPrecision(12));
  }
}
