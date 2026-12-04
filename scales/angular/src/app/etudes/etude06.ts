import { Component } from '@angular/core';
import { SlicePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-etude06',
  imports: [UpperCasePipe, SlicePipe],
  template: `
    <h2>Etude 06 — Formatting text</h2>
    <p>{{ composer | uppercase }} — {{ title }}</p>
    <p>Short title: {{ title | slice: 0 : 8 }}…</p>
    <p>Duration: {{ duration }}</p>
    <p>Words: {{ wordCount }}</p>
  `,
})
export class Etude06 {
  readonly title = 'Nocturne in E-flat';
  readonly composer = 'Chopin';
  readonly durationSeconds = 185;
  readonly duration = `${Math.floor(this.durationSeconds / 60)}:${String(this.durationSeconds % 60).padStart(2, '0')}`;
  readonly wordCount = this.title.split(' ').length;
}
