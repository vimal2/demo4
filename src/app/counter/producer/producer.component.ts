import { Component } from '@angular/core';
import { CounterService } from 'src/app/counter/counter.service';

@Component({
  selector: 'app-producer',
  templateUrl: './producer.component.html',
  styleUrls: ['./producer.component.css']
})
export class ProducerComponent {

  constructor(private counterService: CounterService) { }

  increment() {
    this.counterService.count.update(value => value + 1);
  }

  decrement() {
    this.counterService.count.update(value => value - 1);
  }
}
