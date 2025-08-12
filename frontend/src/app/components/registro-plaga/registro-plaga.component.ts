import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-registro-plaga',
  standalone: true,  // Esto indica que el componente es independiente
  imports: [CommonModule, FormsModule], // Importaciones necesarias
  templateUrl: './registro-plaga.component.html',
  styleUrls: ['./registro-plaga.component.scss']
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
