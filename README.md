# AnyWorkspace

## Workspace Overview

<!-- LINE_COUNT_PLACEHOLDER_1 -->

**Lines of Code:** `1618`  
**Project Size:** Compact utility 🛠️

| Extension | Files | Effective LOC |
|-----------|--------|----------------:|
| `.ts` | 48 | 709 |
| `.html` | 10 | 650 |
| `.json` | 12 | 176 |
| `.md` | 2 | 80 |
| `.scss` | 7 | 3 |
| **Total** | **79** | **1618** |

<!-- LINE_COUNT_PLACEHOLDER_2 -->

# Extensions VS Code 

* Angular Essentials    - johnpapa.angular-essentials   Version - 20.0.1
* Thunder Client        - rangav.vscode-thunder-client  Version - 2.38.4
* indent-rainbow        - oderwat.indent-rainbow        Version - 8.3.1
* Material Icon Theme   - pkief.material-icon-theme     Version - 5.28.0

# Utilitaire de développement basé sur NodeJS :

* clines                - `npm i -D clines`
* @compodoc/compodoc    - `ng add @compodoc/compodoc`
* json-server           - `npm i -D json-server`

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.10.


# Structure du workspace :

*  Les librairies commence par `lib`  et possèdent un `prefixe unique`
*  Les Application commence par `app`  et utilisent le prefixe `app`

## Congigurations :

* `angular.json`    - Congiguration des projets.
* `tsconfig.json`   - Congiguration des alias d'import.

# Application et librairies :

* lib-core      - `ng g lib lib-core --prefix=core`
    * Logique Standardisée  et Bridges Logiques Utilitaires
* lib-ui        - `ng g lib lib-ui   --prefix=ui`
     * UI Standardisée et Bridges Graphiques
* app-dashboard - `ng g app app-dashboard`
* app-legacy    - `ng g app app-legacy --standalone=false`


# Travaillar dans un projet :

> `ng COMMAND OPTIONS  --project=PROJECT_NAME`


# lib-core structure :

```less
/
│
├── interfaces/         # Pattern, DTO Commun ....
│
├── services/           # Utilitaires Techniques
│
├── semantics/          # Vocabulaire Applicatif
│
├── tokens/             # Option de DI a desitination des services
│
└──   
```

# Choisir un modèle Angular de réactivité :

* Full Zone JS
* ChangeDetectionStrategy.OnPush.
* ZoneLess - https://angular.dev/guide/zoneless


## Observable RXJS

> Implementation de l`Observer Pattern` solution la relation `One to Many` 
> https://refactoring.guru/fr/design-patterns/observer

**Sources Observables**

* Observable

* Subject           - Publie à un nouvel "observer" la PROCHAINE valeur SUIVANT la souscription
* BehaviorSubject   - Publie à un nouvel "observer" la NDERNIERE valeurs PRECEDANT la souscription (puis les suivantes)
* ReplaySubject     - Publie à un nouvel "observer" la N valeurs précedant la souscription (puis les suivantes)
* AsyncSubject      - Publie à un nouvel "observer" la DERNIERE valeur APRES COMPLETION

## Angular Core Concept

* NgModule      - Orgnisation ( Component, Directive, Pipe, Service )
* Service       - Logique     ( Technique, Métier )
* Component     - Unité de l'IHM
    * Directive - Augmentation de composants
    * Pipe      - Normalisation de regle de presentation

## Angular Core Mechanics

* Forms
* DI
* Routing

## Angular Décorateurs et Evolutions Syntaxique

> https://angular.dev/reference/migrations

**Creation**
* `@NgModule`
* `@Injectacle`
* `@Component` 
* `@Directive` 
* `@Pipe` 

**Communication**
* `@HostListener`       -> migration `host annotation`
* `@HostBinding`        -> migration `host annotation`
* `@Attribute`          -> migration `host annotation`

* `@ViewChild`          -> migration vers signal `viewChild()`
* `@ViewChildren`       -> migration vers signal `viewChildren()`
* `@ContentChild`       -> migration vers signal `contentChild()`
* `@ContentChildren`    -> migration vers signal `contentChildren()`
* `@Input`              -> migration vers signal `input()`
* `@Output`             -> migration vers signal `output()`
*                       -> `model()` combine `input()` et  `output()`

**Injection**
* `@Inject`     -> migration vers `inject()`
* `@Host`       -> option `inject()`
* `@Self`       -> option `inject()`
* `@SkipSelf`   -> option `inject()`
* `@Optional`   -> option `inject()`

## Evolution du Control Flow des templates

> https://angular.dev/reference/migrations

> https://angular.dev/guide/templates/control-flow



## Niveau de codes

> Abstraction : Utile, Connue, Mono Responsabilité

1. Fonctionnel : Mise en oeuvre d efonctionnalité.
2. Abstraction Spécialisée : supportant un code fonctionnel spécifique.
3. Abstraction Générique   : supportant le code applicatif.
4. Abstraction Agnostique  : supportant le code indépendamment de l'application.

# DDD in Angular ?

> https://www.angulararchitects.io/blog/all-about-ddd-for-frontend-architectures-with-angular-co/

## Directive Composition

> https://angular.dev/guide/directives/directive-composition-api#



## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
