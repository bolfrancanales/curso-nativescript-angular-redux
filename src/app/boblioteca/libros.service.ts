import { Injectable } from '@angular/core'

export interface Libro {
  id: number
  titulo: string
  autor: string
  descripcion: string
}

@Injectable({
  providedIn: 'root',
})
export class LibrosService {
  private libros: Libro[] = [
    {
      id: 1,
      titulo: 'Un mundo feliz',
      autor: 'Aldous Huxley',
      descripcion: 'Una sociedad que sacrifica la libertad para mantener la estabilidad.',
    },
    {
      id: 2,
      titulo: 'Crimen y castigo',
      autor: 'Fiódor Dostoievski',
      descripcion: 'Una historia sobre la culpa, la conciencia y las consecuencias de nuestros actos.',
    },
    {
      id: 3,
      titulo: 'Rebelión en la granja',
      autor: 'George Orwell',
      descripcion: 'Una fábula sobre el poder y la corrupción de los ideales.',
    },
  ]

  obtenerLibros(): Libro[] {
    return this.libros
  }

  obtenerLibro(id: number): Libro | undefined {
    return this.libros.find((libro) => libro.id === id)
  }
}