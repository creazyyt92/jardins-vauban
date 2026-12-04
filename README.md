# Les Jardins de Vauban

Site de présentation de logements à Bordeaux. Les lots et les demandes de
contact sont gérés dans Airtable ; le site est construit avec Next.js et
déployé sur Vercel.

## Fonctionnalités

- Affichage des lots, de leur prix, surface, étage, statut et photo.
- Filtres par type, disponibilité, prix, surface et étage.
- Formulaire de contact relié à un lot, avec enregistrement dans Airtable.
- Statuts des logements modifiables directement dans Airtable.
- Présentation du programme et affichage du nombre total de lots.

## Lancer le projet en local

Installe les dépendances :

```bash
npm install
```

Crée un fichier `.env.local` à la racine du projet et ajoute les deux variables
Airtable :

```env
AIRTABLE_TOKEN=ton_jeton_airtable
AIRTABLE_BASE_ID=ton_identifiant_de_base
```

Ne partage pas ce fichier et ne l’ajoute jamais à Git. Il est ignoré par le
fichier `.gitignore`.

Démarre ensuite le serveur local :

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

## Préparer Airtable

La base doit contenir deux tables.

### Table `Lots`

Le site utilise les champs suivants :

- `Nom` : nom ou numéro du logement.
- `Type` : par exemple `T2`, `T3` ou `T4`.
- `Prix`, `Surface` et `Etage` : valeurs numériques.
- `Statut` : statut du lot, par exemple `Disponible`, `Optionné` ou `Vendu`.
- `Photos` : pièce jointe contenant la photo du logement.

Le filtre « Disponibles seulement » recherche le statut exact `Disponible`.

### Table `Demandes`

Le formulaire enregistre le nom, l’adresse e-mail, le lot choisi et le message
facultatif. Le champ `Lot souhaité` doit être lié à la table `Lots`.

## Où se trouve le code ?

- `app/page.tsx` : récupère les lots côté serveur et affiche la page.
- `app/lots-list.tsx` : affiche et filtre les logements dans le navigateur.
- `app/demande-form.tsx` : formulaire envoyé par le visiteur.
- `app/api/demande/route.ts` : vérifie la demande et l’enregistre dans Airtable.
- `app/globals.css` : styles et couleurs du site.
- `DECISIONS.md` : raisons des choix techniques et limites connues.

La page lit Airtable côté serveur et revalide les données toutes les
60 secondes. Le jeton Airtable n’est pas envoyé au navigateur.

## Vérifications

```bash
npm run lint
npm run build
```

Pour tester le formulaire, utilise des données fictives et supprime ensuite la
demande de test dans Airtable.

## Déploiement sur Vercel

Le dépôt GitHub est connecté à Vercel. Configure `AIRTABLE_TOKEN` et
`AIRTABLE_BASE_ID` dans les variables d’environnement du projet Vercel, puis
pousse les changements sur la branche de production. Vercel lance alors un
nouveau déploiement.

Ne publie jamais de jeton Airtable dans le dépôt, le README ou une capture
d’écran.

## Limites connues

- Les filtres sont appliqués dans le navigateur et conviennent à un catalogue
  de petite taille. Pour un grand catalogue, prévoir pagination et filtres côté
  serveur.
- Le site compte les logements, pas les demandes de contact.
- Avant un usage commercial réel, prévoir une politique de confidentialité
  adaptée et une protection contre les envois automatisés.
