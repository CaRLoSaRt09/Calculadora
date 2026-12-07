import { Component, inject, signal } from '@angular/core';
import { CalculadoraService, Operador } from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  private calc = inject(CalculadoraService);

  readonly pantalla = signal('0');
  readonly teclas = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'];
  esOperador = (t: string): t is Operador => '+−×÷'.includes(t);
  private acumulado: number | null = null;
  private operador: Operador | null = null;
  private nuevoNumero = true; // el siguiente dígito reemplaza la pantalla

  digito(d: string) {
    if (this.nuevoNumero) {
      this.pantalla.set(d === '.' ? '0.' : d);
      this.nuevoNumero = false;
    } else if (d !== '.' || !this.pantalla().includes('.')) {
      this.pantalla.update(p => (p === '0' && d !== '.' ? d : p + d));
    }
  }

  operar(op: Operador) {
    if (!this.nuevoNumero || this.acumulado === null) this.resolver();
    if (this.pantalla() === 'Error') return;
    this.operador = op;
  }

  igual() {
    this.resolver();
    this.operador = null;
  }

  borrar() {
    this.pantalla.set('0');
    this.acumulado = null;
    this.operador = null;
    this.nuevoNumero = true;
  }

  private resolver() {
    const actual = Number(this.pantalla());
    try {
      this.acumulado =
        this.acumulado !== null && this.operador
          ? this.calc.calcular(this.acumulado, this.operador, actual)
          : actual;
      this.pantalla.set(String(this.acumulado));
    } catch {
      this.borrar();
      this.pantalla.set('Error');
    }
    this.nuevoNumero = true;
  }
}
