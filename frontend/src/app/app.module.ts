import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
//import { AppComponent } from './app.component';
import { RegistroPlagaComponent } from './components/registro-plaga/registro-plaga.component';

@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    RegistroPlagaComponent 
  ],
  providers: [],
  
})
export class AppModule { }