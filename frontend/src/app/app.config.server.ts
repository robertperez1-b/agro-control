import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering()
    // Aquí puedes agregar otros proveedores si es necesario
  ]
};

// Si necesitas usar las rutas del servidor, asegúrate de que estén configuradas en tu aplicación principal
export const config = mergeApplicationConfig(appConfig, serverConfig);
