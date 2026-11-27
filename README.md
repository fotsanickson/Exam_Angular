# Exam_Angular — Kitsunes Battle

Examen portant sur la prise en main et la compréhension des mécanismes d'Angular.

L'application permet de consulter une liste de Kitsunes, de voir le détail de chacun, d'en créer de nouveaux et de les faire s'affronter.

## Lancer le projet

Prérequis : Node.js et la CLI Angular (`npm install -g @angular/cli`).

```bash
npm install
ng serve
```

L'application est ensuite accessible sur http://localhost:4200.

## Fonctionnalités

| Écran | Ce qu'il fait |
|---|---|
| Barre de navigation | Reste en haut de l'écran au scroll, contient les liens vers les écrans |
| Liste | Affiche tous les Kitsunes (nom et état de repos), avec un style particulier pour les Kitsunes boostés |
| Détails | Affiche tous les attributs. Un bouton donne 25 % de chance de booster le Kitsune ; il est désactivé si le Kitsune est déjà boosté ou après 3 échecs d'affilée |
| Kitsune introuvable | Affiché si le Kitsune demandé n'existe pas ou si l'URL est inconnue, avec un lien de retour vers la liste |
| Ajout | Formulaire de création. `enRepos`, `victoires` et `boost` sont initialisés par défaut ; un nom déjà utilisé est refusé |
| Bataille | Sélection de 2 Kitsunes disponibles, combat, résultat affiché après 3 secondes, perdant au repos pendant 1 minute, boosts remis à `false`, participants désélectionnés |

## Arborescence

```
src
├── styles.css            → couleurs et styles globaux
└── app
    ├── ajout             → écran d'ajout (formulaire)
    ├── bataille          → écran de bataille
    ├── detail            → écran de détail
    ├── introuvable       → écran "Kitsune non trouvé"
    ├── liste             → écran de liste
    ├── navbar            → barre de navigation
    ├── services
    │   └── kitsune.ts    → interface et service (données et logique)
    ├── app.html          → navbar + router-outlet
    └── app.routes.ts     → routes de l'application
```

## Routes

| URL | Écran |
|---|---|
| `/` | Redirige vers `/liste` |
| `/liste` | Liste |
| `/kitsunes?nom=...` | Détails |
| `/ajout` | Ajout |
| `/bataille` | Bataille |
| `/introuvable` | Kitsune introuvable |
| toute autre URL | Redirige vers `/introuvable` |

## Choix techniques

**Formulaire : Signal Form.** C'est la méthode que j'ai le mieux comprise en cours, et celle qui a été mise en avant. Le formulaire est déclaré en TypeScript avec `form()`, relié au HTML avec `[formRoot]` et `[formField]`, et validé avec `required`, `min` et une règle personnalisée pour refuser un nom déjà pris.

**Paramètres d'URL : abonnement à `queryParamMap`.** C'est aussi la méthode que j'ai comprise en cours. Elle permet une mise à jour immédiate selon les actions de l'utilisateur : quand on clique sur un bouton qui reste sur la même route (boost, sélection d'un combattant, combat), le composant n'est pas recréé, mais l'abonnement est quand même notifié.

**Actions par la navigation.** Les boutons utilisent `routerLink` avec `[queryParams]` plutôt que `(click)`. Le composant lit le paramètre reçu et réagit. Pour le boost, le paramètre `essai` change à chaque clic, car Angular ignore une navigation vers une URL identique.

**Signaux.** Ils réagissent tout de suite aux modifications et sont simples à combiner avec `computed` (par exemple, retrouver le Kitsune affiché ou la liste des Kitsunes disponibles).

**Couleurs globales.** Le design étant commun à tous les écrans, les couleurs sont déclarées une seule fois sous forme de variables CSS dans `styles.css`. Les composants les utilisent avec `var(...)`, et la police déclarée sur `body` est héritée partout.

### Pourquoi éviter `??` et `?.`

`params.get(...)` renvoie soit un texte, soit `null`. Au départ, j'écrivais `params.get('nom') ?? ''` pour remplacer `null` par un texte vide.

J'ai préféré typer directement les signaux en `string | null`. On peut alors y mettre la valeur telle quelle (`this.nom.set(params.get('nom'))`), ce qui est plus simple à lire. Dans les templates, `@if` / `@else` remplace `?.` et `??`, ce qui reste dans la syntaxe vue en cours.

## Bonnes pratiques du cours appliquées

- **Données privées dans le service :** le signal modifiable est privé et exposé aux composants en lecture seule avec `.asReadonly()`. Seules les méthodes du service le modifient (`booster`, `creer`, `finirCombat`).
- **Logique métier dans le service :** le calcul du combat et la mise au repos sont dans le service, les composants restent centrés sur l'affichage.
- **Injection avec `inject()`** pour le service, `Router` et `ActivatedRoute`.
- **Visibilité :** `protected` pour ce qui est utilisé dans le template, `private` pour le reste.
- **Control flow :** `@if` / `@else`, `@for` avec `track` et `@empty`.
- **Routing :** route `''` avec `pathMatch: 'full'`, route `**` placée en dernier, `routerLinkActive` pour le lien actif, redirection par le code après la création d'un Kitsune.
- **Styles :** styles communs dans `styles.css` ; `:host` dans les composants pour styliser leur propre balise, en accord avec l'encapsulation CSS.
