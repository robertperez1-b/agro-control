import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

import { AppComponent } from './app.component';
import { RegistroPlagaComponent } from './components/registro-plaga/registro-plaga.component';
import { HistorialPlagasComponent } from './components/historial-plagas/historial-plagas.component';

@NgModule({
  declarations: [
    AppComponent,
    RegistroPlagaComponent,
    HistorialPlagasComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
