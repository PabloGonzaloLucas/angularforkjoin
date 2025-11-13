import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Equipo } from './models/Equipo';
import { EquipoComponent } from './components/equipo.component/equipo.component';

const routes: Routes = [
  {path:"equiposdelay/:idequipo/:delay?", component:EquipoComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
