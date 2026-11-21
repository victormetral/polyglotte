import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Etude01 } from './etudes/etude01';
import { Etude02 } from './etudes/etude02';

@Component({
  imports: [RouterOutlet, Etude01, Etude02],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('polyglotte-angular');
}
