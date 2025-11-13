import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { forkJoin, Observable, map, delay } from "rxjs";
import { Jugador } from "../models/Jugador";
import { environment } from "../../environments/environment.development";
import { Equipo } from "../models/Equipo";
import { DatosEquipo } from "../models/DatosEquipo";

@Injectable()
export class ServiceFutbol{
  constructor(private _http: HttpClient){}

  getJugadoresEquipo(idEquipo: number): Observable<Array<Jugador>> {

    let request = "api/jugadores/jugadoresequipos/" + idEquipo;

    let url = environment.urlApiEjemplos + request;

    return this._http.get<Array<Jugador>>(url);

  }


  findEquipo(idEquipo: number): Observable<Equipo> {

    let request = "api/equipos/" + idEquipo;

    let url = environment.urlApiEjemplos + request;

    return this._http.get<Equipo>(url);

  }

  getEquipos(): Observable<Array<Equipo>> {

    let request = "api/equipos";

    let url = environment.urlApiEjemplos + request;

    return this._http.get<Array<Equipo>>(url);

  }


  getDatosEquipo(idEquipo: number, hayDelay: boolean): Observable<DatosEquipo>{
    // Combinamos en paralelo la petición del equipo y la de sus jugadores
    if(hayDelay){
      return forkJoin({
        equipo: this.findEquipo(idEquipo),
        jugadores: this.getJugadoresEquipo(idEquipo)
      }).pipe(
        delay(2000),
        map(result => {
          const datos = new DatosEquipo();
          datos.equipo = result.equipo;
          datos.jugadores = result.jugadores;
          return datos;
        })
      );
    }
    else{
      return forkJoin({
        equipo: this.findEquipo(idEquipo),
        jugadores: this.getJugadoresEquipo(idEquipo)
      }).pipe(
        map(result => {
          const datos = new DatosEquipo();
          datos.equipo = result.equipo;
          datos.jugadores = result.jugadores;
          return datos;
        })
      );
    }

  }
}
