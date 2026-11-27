import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { form, FormField, FormRoot, min, required, validate } from '@angular/forms/signals';
import { Kitsune } from '../services/kitsune';

@Component({
  selector: 'app-ajout',
  imports: [FormRoot, FormField],
  templateUrl: './ajout.html',
  styleUrl: './ajout.css',
})
export class Ajout {
  private gestion = inject(Kitsune);
  private router = inject(Router);

  private valeursInitiales = { nom: '', description: '', pv: 0, force: 0, vitesse: 0 };

  protected model = signal({ ...this.valeursInitiales });

  protected form = form(
    this.model,
    (schema) => {
      required(schema.nom, { message: 'Le nom est obligatoire' });
      required(schema.description, { message: 'La description est obligatoire' });
      min(schema.pv, 1, { message: 'Les PV doivent être au minimum de 1' });
      min(schema.force, 1, { message: 'La force doit être au minimum de 1' });
      min(schema.vitesse, 1, { message: 'La vitesse doit être au minimum de 1' });


      validate(schema.nom, ({ value }) =>
        this.gestion.existe(value())
          ? { kind: 'nomPris', message: 'Ce nom est déjà utilisé' } : null
      );
    },
    {
      submission: {
        action: async () => {
          const v = this.form().value();
          this.gestion.creer(v.nom, v.description, v.pv, v.force, v.vitesse);
          this.model.set({ ...this.valeursInitiales });
          this.form().reset();
          this.router.navigate(['/liste']);
        },
      },
    }
  );
}