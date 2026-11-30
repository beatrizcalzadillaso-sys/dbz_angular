import { Component } from '@angular/core';
import { Personaje } from '../interfaces/dbz.interface';
import { Agregar } from '../agregar/agregar';
import { Personajes } from '../personajes/personajes';

@Component({
  imports: [Agregar, Personajes],
  selector: 'app-main-page',
  styleUrl: './main-page.css',
  templateUrl: './main-page.html',
})
export class MainPage {
  // PROPIEDAD DE MAIN PAGE
  personajes: Personaje[] = [
    { nombre: 'Goku', poder: 15000 },
    { nombre: 'Vegeta', poder: 9000 },
  ];
  // PROPIEDAD DE MAIN PAGE
  nuevo: Personaje = {
    nombre: '',
    poder: 0,
  };

  agregarPersonaje(personaje: Personaje) {
    this.personajes = [...this.personajes, personaje];
  }
}
