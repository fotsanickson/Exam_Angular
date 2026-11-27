import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Kitsune } from '../services/kitsune';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-detail',
  styleUrl: './detail.css',
  templateUrl: './detail.html',
})
export class Detail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private gestion = inject(Kitsune);

  private nom = signal('');
  protected kitsune = computed(() =>
    this.gestion.kitsunes().find(k => k.nom === this.nom())
  );
  protected echecs = signal(0);

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.nom.set(params.get('nom') ?? '');

      if (!this.kitsune()) {
        this.router.navigate(['/introuvable']);
        return;
      }

      if (params.get('essai')) {
        this.tenterBoost();
      }
    });
  }

  private tenterBoost(): void {
    if (Math.random() < 0.25) {
      this.gestion.booster(this.nom());
    } else {
      this.echecs.update(n => n + 1);
    }
  }
}
