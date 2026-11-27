import { Component, inject } from '@angular/core';
import { Kitsune } from '../services/kitsune';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-liste',
  styleUrl: './liste.css',
  templateUrl: './liste.html',
})
export class Liste {
  private readonly gestion = inject(Kitsune);
  protected readonly kitsunes = this.gestion.kitsunes;
}
