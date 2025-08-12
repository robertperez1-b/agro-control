import { Component } from '@angular/core';

@Component({
  selector: 'app-registro-plaga',
  templateUrl: './registro-plaga.component.html',
  styleUrl: './registro-plaga.component.scss'
})
export class RegistroPlagaComponent {
  plaga = {
    tipo: '',
    intensidad: ''
  };

  tiposPlagas = ['Insectos', 'Hongos', 'Bacterias', 'Virus'];
  nivelesIntensidad = ['Baja', 'Media', 'Alta'];

  onSubmit() {
    // Aquí puedes agregar la lógica para guardar la plaga
    console.log('Formulario enviado:', this.plaga);
  }
}
