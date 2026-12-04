import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Etude01 } from './etudes/etude01';
import { Etude02 } from './etudes/etude02';
import { Etude03 } from './etudes/etude03';
import { Etude04 } from './etudes/etude04';
import { Etude05 } from './etudes/etude05';
import { Etude06 } from './etudes/etude06';

@Component({
  imports: [RouterOutlet, Etude01, Etude02, Etude03, Etude04, Etude05, Etude06],  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('polyglotte-angular');
}
