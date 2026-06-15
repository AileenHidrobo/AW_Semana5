import { Routes } from '@angular/router';
import { Preguntas } from './preguntas/preguntas';
import { InsertarPreguntas } from './preguntas/insertar-pregunta/insertar-pregunta';
import { EditarPregunta } from './preguntas/editar-pregunta/editar-pregunta';
import { EliminarPregunta } from './preguntas/eliminar-pregunta/eliminar-pregunta';
import { Respuestas } from './respuestas/respuestas';
import { InsertarRespuesta } from './respuestas/insertar-respuesta/insertar-respuesta';
import { EditarRespuesta } from './respuestas/editar-respuesta/editar-respuesta';
import { EliminarRespuesta } from './respuestas/eliminar-respuesta/eliminar-respuesta';

export const routes: Routes = [
    {
        path:'',
        component: Preguntas,
        pathMatch:"full"
    },
     {
        path:'insertar',
        component: InsertarPreguntas,
        pathMatch:"full"
    },
     {
        path:'editar',
        component: EditarPregunta,
        pathMatch:"full"
    },
    {
    path:'respuestas',
    component: Respuestas
    },
     {
        path:'eliminar',
        component: EliminarPregunta,
        pathMatch:"full"
     }, 
     {
    path:'respuestas',
    component: Respuestas 
     },
{
    path:'insertar-respuesta',
    component: InsertarRespuesta
},
{
    path:'editar-respuesta',
    component: EditarRespuesta
},
{
    path:'eliminar-respuesta',
    component: EliminarRespuesta
}
];
