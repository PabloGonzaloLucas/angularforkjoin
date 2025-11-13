import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { DatosEquipo } from '../../models/DatosEquipo';
import { ServiceFutbol } from '../../service/serviceFutbol';

@Component({
  selector: 'app-equipo.component',
  standalone: false,
  templateUrl: './equipo.component.html',
  styleUrls: ['./equipo.component.css'],
})
export class EquipoComponent implements OnInit{
  public dataequipo! : DatosEquipo
  constructor(private _activeRoute : ActivatedRoute, private _service : ServiceFutbol){}

  ngOnInit(): void {
  this._activeRoute.params.subscribe((params: Params) => {
    let idEquipo = parseInt(params['idequipo']);
    this._service.getDatosEquipo(idEquipo, false).subscribe(res => {
      // Ajuste de longitud de descripción, manteniendo la lógica original
      if (res.equipo && res.equipo.descripcion) {
        res.equipo.descripcion = res.equipo.descripcion.substring(0, 250);
      }
      this.dataequipo = res;
    });
  })
  }



}
