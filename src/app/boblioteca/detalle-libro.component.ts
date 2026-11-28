import { Component } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { Libro, LibrosService } from './libros.service'

@Component({
  selector: 'app-detalle-libro',
  standalone: false,
  templateUrl: './detalle-libro.component.html',
})
export class DetalleLibroComponent {
  libro: Libro | undefined

  constructor(
    private ruta: ActivatedRoute,
    private librosService: LibrosService,
    private router: RouterExtensions,
  ) {
    const id = Number(this.ruta.snapshot.paramMap.get('id'))
    this.libro = this.librosService.obtenerLibro(id)
  }

  volver(): void {
    this.router.back()
  }
}