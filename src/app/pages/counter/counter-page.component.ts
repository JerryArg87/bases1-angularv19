import { Component, signal } from "@angular/core";


@Component({
  templateUrl: './counter-page.component.html'
})
export class CounterPageComponente{
  counter = 10;
  counterSignal = signal(10);

  isIncremental(value: number) {
    this.counterSignal.update( (c) => c + value)
  }

  resetCounter(){
    this.counterSignal.set(0);
  }
}
