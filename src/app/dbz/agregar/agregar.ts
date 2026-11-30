import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Personaje } from '../interfaces/dbz.interface';

@Component({
  imports: [FormsModule],
  selector: 'app-agregar',
  styleUrl: './agregar.css',
  templateUrl: './agregar.html',
})
export class Agregar {
  // RECIBE EL PERSONAJE POR DEFECTO DEL PADRE
  @Input() nuevo: Personaje = {
    nombre: '',
    poder: 0,
  };

  //  EVENTO PARA ENVIAR UN PERSONAJE AL PADRE
  @Output() personajeAgregado = new EventEmitter<Personaje>();

  agregar() {
    // VALIDA EL NOMBRE
    if (this.nuevo.nombre.trim().length === 0) return;
    console.log(this.nuevo);
    // ENVIA EL PERSONAJE AL PADRE
    this.personajeAgregado.emit(this.nuevo);
    // REINICIA EL FORMULARIO
    this.nuevo = { nombre: '', poder: 0 };
  }
}
