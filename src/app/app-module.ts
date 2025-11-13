import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { MenuequiposComponent } from './components/menuequipos.component/menuequipos.component';
import { provideHttpClient } from '@angular/common/http';
import { ServiceFutbol } from './service/serviceFutbol';
import { EquipoComponent } from './components/equipo.component/equipo.component';

@NgModule({
  declarations: [
    App,
    MenuequiposComponent,
    EquipoComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    ServiceFutbol
  ],
  bootstrap: [App]
})
export class AppModule { }
