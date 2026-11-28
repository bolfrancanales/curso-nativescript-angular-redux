import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  NativeScriptRouterModule,
  registerElement
} from '@nativescript/angular'

import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh'
import { ListaLibrosComponent } from './lista-libros.component'
import { DetalleLibroComponent } from './detalle-libro.component'
import { BusquedaValidaDirective } from './busqueda-valida.directive'

registerElement('PullToRefresh', () => PullToRefresh)

@NgModule({
  declarations: [
    ListaLibrosComponent,
    DetalleLibroComponent,
    BusquedaValidaDirective
  ],
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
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