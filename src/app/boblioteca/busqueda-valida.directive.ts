import { Directive, forwardRef } from '@angular/core'
import {
  AbstractControl,
  NG_VALIDATORS,
  ValidationErrors,
  Validator
} from '@angular/forms'

@Directive({
  selector: '[appBusquedaValida]',
  standalone: false,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => BusquedaValidaDirective),
      multi: true,
    }
  ],
})
export class BusquedaValidaDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    const texto = String(control.value ?? '').trim()

    return texto.length === 0 || texto.length >= 3
      ? null
      : { busquedaCorta: true }
  }
}