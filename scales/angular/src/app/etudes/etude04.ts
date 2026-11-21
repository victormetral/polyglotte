import { Component } from '@angular/core';

@Component({
  selector: 'app-etude04',
  template: `
    <h2>Etude 04 — Comparisons</h2>
    <p>Slower than target: {{ isSlow }}</p>
    <p>Tempo is exactly 92: {{ tempo === 92 }}</p>
  `,
})
export class Etude04 {
  readonly tempo = 92;
  readonly target = 120;
  readonly isSlow = this.tempo < this.target;
}
