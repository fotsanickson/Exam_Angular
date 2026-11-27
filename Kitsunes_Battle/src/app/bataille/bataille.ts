import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Kitsune } from '../services/kitsune';

@Component({
  imports: [RouterLink],
  selector: 'app-bataille',
  styleUrl: './bataille.css',
  templateUrl: './bataille.html',
})
export class Bataille implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private gestion = inject(Kitsune);

  // Critère 1 : seuls les Kitsunes disponibles
  protected disponibles = computed(() =>
    this.gestion.kitsunes().filter(k => !k.enRepos)
  );

  protected k1 = signal('');
  protected k2 = signal('');
  protected combattant1 = computed(() => this.disponibles().find(k => k.nom === this.k1()));
  protected combattant2 = computed(() => this.disponibles().find(k => k.nom === this.k2()));

  protected enCours = signal(false);
  protected resultat = signal('');

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.k1.set(params.get('k1') ?? '');
      this.k2.set(params.get('k2') ?? '');

      if (params.get('combat') && !this.enCours()) {
        this.lancerCombat();
      }
    });
  }

  private lancerCombat(): void {
    const a = this.combattant1();
    const b = this.combattant2();
    if (!a || !b) return;

    this.enCours.set(true);
    this.resultat.set('');

    const gagnant = this.gestion.combattre(a, b);
    const perdant = gagnant === a ? b : a;

    // Critère 6 : résultat après 3 secondes
    setTimeout(() => {
      this.resultat.set(`${gagnant.nom} remporte le combat contre ${perdant.nom} !`);
      this.gestion.finirCombat(gagnant.nom, perdant.nom);
      this.enCours.set(false);
      this.router.navigate(['/bataille']); // désélection des 2 participants
    }, 3000);
  }
}
