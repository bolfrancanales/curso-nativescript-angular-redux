import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { isAndroid } from '@nativescript/core'
import { Libro, LibrosService } from './libros.service'

@Component({
  selector: 'app-lista-libros',
  standalone: false,
  templateUrl: './lista-libros.component.html',
})
export class ListaLibrosComponent {
  libros: Libro[]
  mensajePlataforma = ''

  constructor(
    private librosService: LibrosService,
    private router: RouterExtensions,
  ) {
    this.libros = this.librosService.obtenerLibros()

    if (isAndroid) {
      this.mensajePlataforma = 'Biblioteca ejecutándose en Android'
    }
  }

  verDetalle(libro: Libro): void {
    this.router.navigate(['/biblioteca', libro.id])
  }
}