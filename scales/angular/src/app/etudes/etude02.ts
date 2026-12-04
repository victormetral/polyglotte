import { Component } from '@angular/core';

@Component({
  selector: 'app-etude02',
  template: `
    <h2>Etude 02 — Expressions</h2>
    <p>Total beats: {{ bars * beatsPerBar }}</p>
    <p>Title: {{ title.toUpperCase() }}</p>
    <p>Single braces: {{ '{' }} bars {{ '}' }} </p>
  `,
})

export class Etude02 {
  readonly bars = 32;
  readonly beatsPerBar = 4;
  readonly title = 'Nocturne';
}
