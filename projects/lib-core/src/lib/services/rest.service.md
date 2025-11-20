

# `RestService` - Service Angular pour la consommation REST

Le `RestService` est un service Angular générique conçu pour simplifier les appels HTTP vers une API REST. Il encapsule les opérations **CRUD** classiques (Create, Read, Update, Delete) et retourne toujours un `Observable` de type `ProcessResponse<T>` pour gérer les réponses de manière uniforme.

> 💡 **Astuce** : `ProcessResponse<T>` est un wrapper autour de la donnée renvoyée par le serveur, permettant de centraliser la gestion des erreurs et des statuts.

---

## Injection et configuration

Avant d’utiliser le service, assurez-vous d’avoir fourni le token `REST_ENDPOINT` dans votre module Angular :

```ts
import { REST_ENDPOINT } from './tokens';

@NgModule({
  providers: [
    { provide: REST_ENDPOINT, useValue: 'https://api.monsite.com' }
  ]
})
export class AppModule {}
```

Ensuite, il suffit d’injecter le service dans vos composants ou services :

```ts
import { RestService } from './services/rest.service';

constructor(private restService: RestService) {}
```

---

## Méthodes disponibles

### 1. **create**

Crée une nouvelle ressource côté serveur.

```ts
interface User extends RootDTO {
  name: string;
  email: string;
}

const newUser = { name: 'Alice', email: 'alice@example.com' };

this.restService.create<User>('users', newUser).subscribe({
  next: (response) => console.log('Utilisateur créé', response),
  error: (err) => console.error('Erreur', err)
});
```

---

### 2. **read**

Récupère une ou plusieurs ressources.

* **Tous les éléments** :

```ts
this.restService.read<User>('users').subscribe({
  next: (response) => console.log('Liste des utilisateurs', response),
});
```

* **Un élément par ID** :

```ts
this.restService.read<User>('users', 42).subscribe({
  next: (response) => console.log('Utilisateur trouvé', response),
});
```

> ⚠️ Attention : L’URL est construite automatiquement selon la présence de l’`id`.

---

### 3. **update**

Met à jour partiellement une ressource existante.

```ts
const updateData = { email: 'alice.new@example.com' };

this.restService.update<User>('users', { id: 42, name: 'Alice', email: '' }, updateData)
  .subscribe({
    next: (response) => console.log('Utilisateur mis à jour', response)
  });
```

---

### 4. **delete**

Supprime une ressource existante.

```ts
this.restService.delete<User>('users', { id: 42, name: 'Alice', email: 'alice@example.com' })
  .subscribe({
    next: (response) => console.log('Utilisateur supprimé', response)
  });
```

---

## Points importants

* Le service utilise `AsyncSubject` pour garantir que l’Observable ne publie qu’une seule fois la réponse et se termine immédiatement après.
* Les erreurs HTTP peuvent être transformées en erreurs applicatives via `toApplicationError`.
* Le `endpoint` doit impérativement être configuré, sinon le service déclenchera une exception au runtime.


