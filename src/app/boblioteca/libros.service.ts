import { Injectable } from '@angular/core'

export interface Libro {
  id: number
  titulo: string
  autor: string
  descripcion: string
  categoria?: string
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

  private novedades: Omit<Libro, 'id'>[] = [
    {
      titulo: 'La metamorfosis',
      autor: 'Franz Kafka',
      descripcion: 'Una transformación inesperada altera la vida de Gregorio Samsa.',
    },
    {
      titulo: 'El extranjero',
      autor: 'Albert Camus',
      descripcion: 'Una novela sobre el absurdo y la relación del individuo con la sociedad.',
    },
    {
      titulo: 'Noches blancas',
      autor: 'Fiódor Dostoievski',
      descripcion: 'Un encuentro entre dos personas solitarias despierta nuevas esperanzas.',
    },
    {
      titulo: 'La muerte de Iván Ilich',
      autor: 'León Tolstói',
      descripcion: 'Una reflexión sobre la vida y la muerte.',
    },
  ]

  obtenerLibros(): Libro[] {
    return [...this.libros]
  }

  obtenerLibro(id: number): Libro | undefined {
    return this.libros.find((libro) => libro.id === id)
  }

  agregarLibroAleatorio(): Libro | undefined {
    if (this.novedades.length === 0) {
      return undefined
    }

    const indice = Math.floor(Math.random() * this.novedades.length)
    const datos = this.novedades.splice(indice, 1)[0]

    const nuevoLibro: Libro = {
      ...datos,
      id: Math.max(...this.libros.map((libro) => libro.id)) + 1,
    }

    this.libros.push(nuevoLibro)

    return nuevoLibro
  }
}