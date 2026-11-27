import { Service, signal } from '@angular/core';

@Service()
export class Kitsune {
    private listeKitsunes = signal<kitsune[]>([
    { nom: 'Akari', description: 'Renarde de feu à neuf queues', pv: 100, force: 18, vitesse: 12, enRepos: false, victoires: 3, boost: false },
    { nom: 'Kuro', description: 'Kitsune des ombres, discret et rusé', pv: 90, force: 15, vitesse: 20, enRepos: false, victoires: 5, boost: true },
    { nom: 'Yuki', description: 'Esprit des neiges au souffle glacé', pv: 110, force: 14, vitesse: 10, enRepos: false, victoires: 1, boost: false },
    { nom: 'Hoshi', description: 'Renard céleste guidé par les étoiles', pv: 80, force: 20, vitesse: 16, enRepos: true, victoires: 4, boost: false },
    { nom: 'Ren', description: 'Gardien du sanctuaire, calme et robuste', pv: 130, force: 12, vitesse: 8, enRepos: false, victoires: 0, boost: true },
    ]);  
    public readonly kitsunes = this.listeKitsunes.asReadonly();

    trouver(nom: string): kitsune | undefined {
        return this.listeKitsunes().find(k => k.nom === nom);
    }

    booster(nom: string): void {
        this.listeKitsunes.update(liste =>
        liste.map(k => k.nom === nom ? { ...k, boost: true } : k));
    }

    existe(nom: string): boolean {
        const nomRecherche = nom.trim().toLowerCase();

        for (const kitsune of this.listeKitsunes()) {
            if (kitsune.nom.toLowerCase() === nomRecherche) {
                return true;
            }
        }
        return false;
    }


    creer(nom: string, description: string, pv: number, force: number, vitesse: number): void {
    const nouveau: kitsune = {
        nom: nom.trim(),
        description,
        pv,
        force,
        vitesse,
        enRepos: false,
        victoires: 0,
        boost: false,
    };
        this.listeKitsunes.update(liste => [...liste, nouveau]);
    }
}

interface kitsune {
  nom: string;
  description: string;
  pv: number;
  force: number;
  vitesse: number;
  enRepos: boolean;
  victoires: number;
  boost: boolean;
}