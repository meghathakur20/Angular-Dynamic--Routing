import { Component } from '@angular/core';
import { RouterOutlet, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet,ActivatedRoute],
  standalone:true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.css'
})
export class Dashboard  {

  action:any;
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    
  this.route.params.subscribe(params => {
    this.action = params['action'];
    console.log('Action:', this.action);
  });

  }
}
