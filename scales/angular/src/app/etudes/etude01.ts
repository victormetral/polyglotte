import { Component } from "@angular/core";

@Component({
  selector: 'app-etude01',
  template: `
    <h2>Etude 01 — A constant</h2>
    <p>Composer: {{ composer }}</p>
  `,
})

export class Etude01 {
  readonly composer = 'Chopin';
}
