# Guide Global du Projet E-Commerce Admin

Ce document explique la structure du projet, les choix d’architecture, et la manière de continuer le développement de façon propre et cohérente.

## 1) Vision du projet

Application Angular orientée dashboard admin pour la gestion e-commerce.

Objectif actuel:
- Mettre en place une base solide pour la gestion des produits et utilisateurs.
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
    shared/
      ui/
        modal/
        confirm-dialog/
        toast/
        services/
    features/
      dashboard/
        dashboard.routes.ts
        layout/
        products/
          domain/
          application/
          infrastructure/
          presentation/
        users/
          domain/
          application/
          infrastructure/
          presentation/
```

## 4) Architecture DDD/Clean appliquée sur Products & Users

Les features Produits et Utilisateurs suivent 4 couches:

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
- Produits: `repositories/http-product.repository.ts`
- Utilisateurs: `repositories/http-user.repository.ts`

Note:
- Les deux features sont branchées sur Spring Boot local (`http://localhost:8080`).

### Presentation (UI)

Rôle:
- Gérer l’interface utilisateur.
- Appeler la façade application.

Contenu:
- `products-page.component.*`
- `users-page.component.*`
- `forms/*-form.factory.ts` (factory + mapping pour des composants lisibles)
- Composants UI partagés dans `app/shared/ui`

UI/UX déjà livrée:
- Bouton Ajouter Produit avec modal.
- Édition dans modal.
- Suppression avec dialog de confirmation.
- Toast notifications typées (`success`, `error`, `alert`).

## 5) Couche UI partagée (anti-duplication)

Pour éviter la duplication entre Produits et Utilisateurs:

- `shared/ui/modal/ui-modal.component.*`: modal générique
- `shared/ui/confirm-dialog/confirm-dialog.component.*`: confirmation générique
- `shared/ui/services/toast.service.ts`: gestion centralisée des toasts
- `shared/ui/toast/toast-container.component.*`: rendu unique des notifications

Bénéfices:
- Uniformité UX
- Maintenance simplifiée
- Réutilisation rapide sur de nouvelles features

## 6) Flux CRUD actuel

1. L’utilisateur interagit avec la page Produits.
2. Le composant appelle `ProductsFacade`.
3. La façade appelle un use-case (Create/Update/Delete/List).
4. Le use-case dépend du contrat `ProductRepository`.
5. L’implémentation HTTP exécute l’opération vers Spring Boot.
6. La façade recharge l’état (signals) et la UI se met à jour.

## 7) Câblage DI et routing

Le câblage des features est fait dans les routes dashboard.

- Routes: `dashboard/products`, `dashboard/users`
- Providers de feature: repository + use-cases + facade

Ce choix permet:
- D’isoler la feature.
- D’éviter des singletons globaux inutiles.
- De garder la possibilité de changer l’implémentation technique facilement.

## 8) Conventions de développement (équipe)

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

### Pour intégrer une nouvelle API backend

- Garder l’interface repository du domain inchangée.
- Ajouter un repository HTTP dans infrastructure.
- Créer DTO + mapper API <-> entités/commandes.
- Changer seulement le provider de route.

## 9) Qualité et maintenabilité

Bonnes pratiques recommandées:
- Ajouter des tests unitaires sur les use-cases/facade.
- Ajouter des tests composants pour les interactions modales/toasts.
- Centraliser les messages UI (toasts, erreurs) si l’app grossit.
- Réutiliser les composants `shared/ui` au lieu de recréer modales/toasts par feature.

## 10) Démarrage rapide

- Développement: `npm start`
- Build: `npm run build`
- Tests: `npm test`

## 11) État actuel et prochaines étapes

État actuel:
- Base dashboard stable
- CRUD produits fonctionnel (API Spring)
- CRUD utilisateurs fonctionnel (API Spring)
- Architecture DDD/Clean + UI shared appliquée

Prochaines étapes recommandées:
1. Ajouter pagination/filtrage/recherche côté listes.
2. Renforcer la validation métier côté frontend (patterns email/téléphone, règles métier produit).
3. Ajouter interceptors (auth, logging, gestion d’erreurs centralisée).
4. Ajouter authentification/autorisation admin.

---

Si vous rejoignez le projet, commencez par lire ce document puis le code des features Produits/Utilisateurs: ce sont les références d’architecture pour les prochains modules.
