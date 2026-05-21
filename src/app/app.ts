import { Component } from '@angular/core';
import { DashboardComponent } from './components/dashboard/dashboard'; // Importar aquí

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DashboardComponent], // Agregar a imports
  template: `<app-dashboard></app-dashboard>` // Cambiar el template
})
export class AppComponent {
  title = 'quickstock-admin';
}

export const App = AppComponent;