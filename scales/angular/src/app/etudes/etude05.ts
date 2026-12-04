import { Component } from '@angular/core';

@Component({
  selector: 'app-etude05',
  template: `
    <h2>Etude 05 — Conditional rendering</h2>
    @if (isSlow) {
      <p>Speed up: {{ target - tempo }} BPM to go.</p>
    }
    <p>{{ isSlow ? 'Keep practising' : 'Ready for the concert' }}</p>
    @if (mistakes) {
      <p>Mistakes: {{ mistakes }}</p>
    } @else {
      <p>No mistakes</p>
    }
  `,
})

export class Etude05 {
  readonly tempo = 92;
  readonly target = 120;
  readonly mistakes = 0;
  readonly isSlow = this.tempo < this.target;
}
