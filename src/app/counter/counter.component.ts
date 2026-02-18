import { Component } from "@angular/core";

@Component({
  selector: "app-counter",
  template: `
    <h4>Count: {{count}}</h4>

    <app-producer></app-producer>
    <app-consumer id="1"></app-consumer>
    <app-consumer id="2"></app-consumer>
  `,
  styles: [`
    .counter {
      display: flex;
      gap: 20px;
    }
  `],
})
export class CounterComponent {}