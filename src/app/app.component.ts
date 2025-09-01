import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';

@Component({
  selector: 'app-root',
  imports:[RouterOutlet, Dashboard],
  template: `

<app-dashboard></app-dashboard>
<router-outlet></router-outlet>
  `,
  styles: [``],
})
export class AppComponent {}
