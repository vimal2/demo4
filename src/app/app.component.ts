import { Component } from '@angular/core';
import { CounterService } from './counter/counter.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  
  constructor(private counterService: CounterService) {}

  get count() {
    return this.counterService.count();
  }

}
