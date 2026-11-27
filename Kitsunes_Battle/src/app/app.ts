import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Bataille } from './bataille/bataille';
import { Ajout } from './ajout/ajout';

@Component({
  imports: [RouterOutlet, Navbar, Bataille, Ajout],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Kitsunes_Battle');
}
