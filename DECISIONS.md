# Décisions techniques — Les Jardins de Vauban

## Objectif

Créer un site permettant de consulter les lots des Jardins de Vauban, de les filtrer par type et d’envoyer une demande de contact liée à un lot dans Airtable.

## Technologies

- Next.js avec TypeScript et App Router.
- Airtable comme source de données pour les lots et les demandes.
- Vercel pour le déploiement.

## Récupération et affichage des lots

La page d’accueil (`app/page.tsx`) est un Server Component. Elle récupère les lots depuis Airtable côté serveur et transmet les données nécessaires aux composants d’affichage.

Les données sont mises en cache avec une revalidation de 60 secondes. Une modification dans Airtable peut donc ne pas apparaître immédiatement sur le site ; elle devient visible après la revalidation du cache.

Le jeton Airtable et l’identifiant de la base sont lus depuis les variables d’environnement `AIRTABLE_TOKEN` et `AIRTABLE_BASE_ID`. Ils ne sont pas intégrés au code client.

## Filtrage des lots

Le composant client `app/lots-list.tsx` filtre les lots par type (T2, T3 ou T4) dans le navigateur, à partir des lots déjà récupérés par le serveur.

Les cartes affichent les informations disponibles dans Airtable : nom, type, surface, étage, prix et statut. Le nombre de lots disponibles est également affiché sur la page d’accueil.

## Demandes de contact

Le formulaire se trouve dans `app/demande-form.tsx`. Il transmet le nom, l’adresse e-mail, le lot sélectionné et le message facultatif à la route `app/api/demande/route.ts`.

La route API valide les données reçues puis crée un enregistrement dans la table `Demandes`. Le champ « Lot souhaité » étant un champ lié à la table `Lots`, le formulaire transmet l’identifiant Airtable du lot plutôt que son nom.

## Gestion des statuts

Les statuts des lots sont gérés directement dans Airtable. Le site les affiche, mais ne permet pas de les modifier. Cela évite d’exposer une fonction de modification publique sur le site.

## Sécurité et configuration

En développement local, les variables d’environnement sont définies dans `.env.local`, fichier exclu du dépôt Git. En production, elles sont configurées dans les variables d’environnement du projet Vercel.

Le jeton Airtable est utilisé uniquement côté serveur et n’est pas préfixé par `NEXT_PUBLIC_`.

## Présentation visuelle

La page utilise une palette sobre et des sections distinctes, la liste des lots et le formulaire de contact. Les changements visuels ne modifient ni la récupération des données ni le fonctionnement de la route API.
Le favicon du site est également réutilisé comme logo dans la navigation.

## Vérifications effectuées

Le site a été testé localement et après déploiement : affichage des lots, filtrage par type, envoi d’une demande et création de l’enregistrement lié dans Airtable.

## Temps consacré

Temps total consacré à l'app web : 2 h 45.
