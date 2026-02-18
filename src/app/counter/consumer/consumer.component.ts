import { Component, Input } from '@angular/core';
import { CounterService } from 'src/app/counter/counter.service';

@Component({
  selector: 'app-consumer',
  templateUrl: './consumer.component.html',
  styleUrls: ['./consumer.component.css']
})
export class ConsumerComponent {

  @Input() id!: String;

  constructor(private counterService: CounterService) { }

  get count() {
    return this.counterService.count();
  }
}
