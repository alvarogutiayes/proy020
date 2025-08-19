import { Component } from '@angular/core';
import { Persona } from './persona';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'proy019';

  personas: Persona[] = [
    {
      id: 1,
      nombre: "Juan Antonio",
      apellido: "Pérez"
    },
    {
      id: 2,
      nombre: "María",
      apellido: "González"
    }
  ];


  persona: Persona = this.personas[0];
}
