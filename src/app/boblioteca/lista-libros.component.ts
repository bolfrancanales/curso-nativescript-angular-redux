import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import {
  action,
  EventData,
  isAndroid,
  ItemEventData,
  View
} from '@nativescript/core'
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh'
import { Toasty } from '@triniwiz/nativescript-toasty'

import { Libro, LibrosService } from './libros.service'

@Component({
  selector: 'app-lista-libros',
  standalone: false,
  templateUrl: './lista-libros.component.html',
})
export class ListaLibrosComponent {
  libros: Libro[]
  librosFiltrados: Libro[]
  textoBusqueda = ''
  mensajePlataforma = ''
  mensajeActualizacion = 'Desliza hacia abajo para agregar un libro'

  constructor(
    private librosService: LibrosService,
    private router: RouterExtensions,
  ) {
    this.libros = this.librosService.obtenerLibros()
    this.librosFiltrados = [...this.libros]

    if (isAndroid) {
      this.mensajePlataforma = 'Biblioteca ejecutándose en Android'
    }
  }

  buscar(): void {
    const texto = this.textoBusqueda.trim().toLowerCase()

    this.librosFiltrados = this.libros.filter((libro) =>
      libro.titulo.toLowerCase().includes(texto) ||
      libro.autor.toLowerCase().includes(texto)
    )
  }

  actualizarLista(evento: EventData): void {
    const control = evento.object as PullToRefresh

    try {
      const nuevoLibro = this.librosService.agregarLibroAleatorio()

      this.libros = this.librosService.obtenerLibros()
      this.buscar()

      this.mensajeActualizacion = nuevoLibro
        ? 'Agregado: ' + nuevoLibro.titulo
        : 'Ya se agregaron todos los libros disponibles'

      this.mostrarToast(this.mensajeActualizacion)
    } finally {
      control.refreshing = false
    }
  }

  async cambiarCategoria(libro: Libro): Promise<void> {
    const categorias = [
      'Novela',
      'Filosofía',
      'Ciencia ficción',
      'Fábula'
    ]

    const seleccion = await action({
      title: 'Categoría del libro',
      message: libro.titulo,
      cancelButtonText: 'Cancelar',
      actions: categorias,
    })

    if (!categorias.includes(seleccion)) {
      return
    }

    libro.categoria = seleccion
    this.buscar()

    this.mostrarToast('Categoría actualizada: ' + seleccion)
  }

  mostrarToast(mensaje: string): void {
    new Toasty({ text: mensaje }).show()
  }

  seleccionarLibro(evento: ItemEventData): void {
    const libro = this.librosFiltrados[evento.index]

    if (libro) {
      this.verDetalle(libro)
    }
  }

  async animarBoton(evento: EventData): Promise<void> {
    const boton = evento.object as View

    try {
      await boton.animate({
        rotate: 360,
        duration: 600,
      })
    } finally {
      boton.rotate = 0
    }
  }

  verDetalle(libro: Libro): void {
    this.router.navigate(['/biblioteca', libro.id])
  }
}