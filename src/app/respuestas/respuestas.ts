import { Component, inject, OnInit } from '@angular/core';
import { IRespuesta } from '../interfaces/irespuesta';
import { RespuestasServices } from '../services/respuestas.services';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-respuestas',
  imports: [RouterLink],
  templateUrl: './respuestas.html',
  styleUrl: './respuestas.css',
})
export class Respuestas implements OnInit {

  lista: IRespuesta[] = [];

  private readonly respuestasServicio = inject(RespuestasServices);

  ngOnInit(): void {
    this.respuestasServicio.todos().subscribe({
      next: (respuestas) => {
        this.lista = respuestas;
        console.log(this.lista);
      },
      error: (er) => {
        console.log('No se pudo cargar las respuestas', er);
      },
    });
  }
}