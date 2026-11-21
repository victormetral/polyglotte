import { Component } from '@angular/core';

@Component({
  selector: 'app-etude03',
  template: `
    <h2>Etude 03 — Duration</h2>
    <p>Track duration: {{ display }}</p>
  `,
})

export class Etude03 {
  readonly totalSeconds = 185;
  readonly minutes = Math.floor(this.totalSeconds / 60);
  readonly seconds = this.totalSeconds % 60;
  readonly display = `${this.minutes}:${String(this.seconds).padStart(2, '0')}`;
}
