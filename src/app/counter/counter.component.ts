import { Component } from "@angular/core";

@Component({
  selector: "app-counter",
  template: `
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
export class CounterComponent {

  // constructor(privat) {}

}