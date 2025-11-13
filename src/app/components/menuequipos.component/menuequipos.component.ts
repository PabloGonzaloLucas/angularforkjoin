import { Component, OnInit } from '@angular/core';
import { Equipo } from '../../models/Equipo';
import { ServiceFutbol } from '../../service/serviceFutbol';

@Component({
  selector: 'app-menuequipos',
  standalone: false,
  templateUrl: './menuequipos.component.html',
  styleUrls: ['./menuequipos.component.css'],
})
export class MenuequiposComponent implements OnInit {
  public equipos! : Array<Equipo>

  constructor(private _serviceFutbol : ServiceFutbol){
    this.equipos = new Array<Equipo>
  }

  ngOnInit(): void {
    this._serviceFutbol.getEquipos().subscribe(res=>{
      this.equipos= res
    })
  }
}
