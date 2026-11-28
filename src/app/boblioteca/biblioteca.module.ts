import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import {
  NativeScriptCommonModule,
  NativeScriptRouterModule
} from '@nativescript/angular';

import { ListaLibrosComponent } from './lista-libros.component';
import { DetalleLibroComponent } from './detalle-libro.component';

@NgModule({
  declarations: [
    ListaLibrosComponent,
    DetalleLibroComponent
  ],
  imports: [
    NativeScriptCommonModule,
    NativeScriptRouterModule.forChild([
      {
        path: '',
        component: ListaLibrosComponent
      },
      {
        path: ':id',
        component: DetalleLibroComponent
      }
    ])
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class BibliotecaModule {}