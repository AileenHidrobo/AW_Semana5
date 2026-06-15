import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IRespuesta } from '../interfaces/irespuesta';

@Injectable({
  providedIn: 'root'
})
export class RespuestasServices {

  private respuestas: IRespuesta[] = [];

  todos(): Observable<IRespuesta[]> {
    return of(this.respuestas);
  }

  insertar(respuesta: IRespuesta): Observable<any> {
    this.respuestas.push(respuesta);
    return of(true);
  }

  editar(id: number, respuesta: IRespuesta): Observable<any> {
    const index = this.respuestas.findIndex(r => r.id === id);

    if(index !== -1){
      this.respuestas[index] = respuesta;
    }

    return of(true);
  }

  eliminar(id: number): Observable<any> {
    this.respuestas = this.respuestas.filter(r => r.id !== id);
    return of(true);
  }
}