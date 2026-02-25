# Guide Global du Projet E-Commerce Admin

Ce document explique la structure du projet, les choix d’architecture, et la manière de continuer le développement de façon propre et cohérente.

## 1) Vision du projet

Application Angular orientée dashboard admin pour la gestion e-commerce.

Objectif actuel:
- Mettre en place une base solide pour la gestion des produits.
- Utiliser une architecture DDD/Clean pour faciliter la maintenance.
- Garder une UI moderne (sidebar, navbar, modales, confirmations, toasts).

## 2) Stack technique

- Angular 21 (standalone components, signals, routing lazy-load)
- TypeScript strict
- Formulaires réactifs
- Tailwind disponible globalement (via styles globaux)
- SSR/prerender activé dans le projet

## 3) Structure globale

```text
src/
  app/
    app.ts
    app.routes.ts
    features/
      dashboard/
        dashboard.routes.ts
        layout/
        products/
          domain/
          application/
          infrastructure/
          presentation/
```

## 4) Architecture DDD/Clean appliquée sur Products

La feature Produits suit 4 couches:

### Domain (métier pur)

Rôle:
- Définir le vocabulaire métier.
- Définir les contrats (interfaces) sans dépendance Angular.

Contenu:
- `entities/product.entity.ts`: entité Produit.
- `commands/product.commands.ts`: commandes métier (create/update).
- `repositories/product.repository.ts`: interface du repository.

Important:
- Aucune dépendance framework dans cette couche.

### Application (cas d’usage)

Rôle:
- Exécuter les scénarios métiers (lister, créer, modifier, supprimer).
- Orchestrer le flux entre présentation et infrastructure.

Contenu:
- `use-cases/*.use-case.ts`
- `facades/products.facade.ts`
- `tokens/product-repository.token.ts` (token DI Angular, hors domain)

Important:
- Le token DI est ici pour préserver un domain propre.

### Infrastructure (implémentation technique)

Rôle:
- Implémenter les interfaces du domain.

Contenu:
- `repositories/in-memory-product.repository.ts`

Évolution prévue:
- Remplacer ce repository mémoire par un repository HTTP Spring Boot sans changer le domain.

### Presentation (UI)

Rôle:
- Gérer l’interface utilisateur.
- Appeler la façade application.

Contenu:
- `products-page.component.*`
- `forms/product-form.factory.ts` (factory + mapping pour un composant plus lisible)

UI/UX déjà livrée:
- Bouton Ajouter Produit avec modal.
- Édition dans modal.
- Suppression avec dialog de confirmation.
- Toast notifications typées (`success`, `error`, `alert`).

## 5) Flux CRUD actuel

1. L’utilisateur interagit avec la page Produits.
2. Le composant appelle `ProductsFacade`.
3. La façade appelle un use-case (Create/Update/Delete/List).
4. Le use-case dépend du contrat `ProductRepository`.
5. L’implémentation active (`InMemoryProductRepository`) exécute l’opération.
6. La façade recharge l’état (signals) et la UI se met à jour.

## 6) Câblage DI et routing

Le câblage de la feature est fait dans les routes dashboard.

- Route: `dashboard/products`
- Providers de feature: repository + use-cases + facade

Ce choix permet:
- D’isoler la feature.
- D’éviter des singletons globaux inutiles.
- De garder la possibilité de changer l’implémentation technique facilement.

## 7) Conventions de développement (équipe)

### Règles de base

- Respecter la séparation des couches.
- Ne pas mettre de logique Angular dans le domain.
- Passer par les use-cases/facade pour les opérations métier.
- Garder les composants UI concentrés sur l’affichage et l’interaction.

### Pour ajouter une nouvelle feature DDD

1. Créer le `domain` (entités + commandes + contrats).
2. Créer les `use-cases` dans `application`.
3. Créer une façade application si la page a plusieurs actions.
4. Implémenter le repository dans `infrastructure`.
5. Créer la page/composants dans `presentation`.
6. Déclarer les providers au niveau route feature.

### Pour migrer de InMemory vers API Spring

- Garder l’interface `ProductRepository` inchangée.
- Ajouter `HttpProductRepository` dans infrastructure.
- Mapper DTO API <-> entités/commandes.
- Changer seulement le provider dans la route.

## 8) Qualité et maintenabilité

Bonnes pratiques recommandées:
- Ajouter des tests unitaires sur les use-cases/facade.
- Ajouter des tests composants pour les interactions modales/toasts.
- Centraliser les messages UI (toasts, erreurs) si l’app grossit.
- Introduire un dossier `shared` pour les composants transverses (dialog, toast) si réutilisation.

## 9) Démarrage rapide

- Développement: `npm start`
- Build: `npm run build`
- Tests: `npm test`

## 10) État actuel et prochaines étapes

État actuel:
- Base dashboard stable
- CRUD produits fonctionnel
- Architecture DDD/Clean appliquée

Prochaines étapes recommandées:
1. Brancher Spring Boot via repository HTTP.
2. Ajouter validation métier plus stricte (ex: SKU unique).
3. Ajouter pagination/filtrage/recherche côté produit.
4. Ajouter authentification/autorisation admin.

---

Si vous rejoignez le projet, commencez par lire ce document puis le code de la feature Produits: c’est la référence d’architecture pour les prochains modules.
