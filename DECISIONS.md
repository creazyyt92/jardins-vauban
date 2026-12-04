# Décisions techniques

- Next.js avec TypeScript et App Router, conformément au besoin.
- Les lots sont lus dans un Server Component ; le jeton Airtable reste côté serveur.
- La lecture Airtable est revalidée toutes les 60 secondes pour équilibrer fraîcheur des données et nombre de requêtes.
- Le filtre par type est côté client pour donner un retour immédiat sur un petit catalogue.
- Les demandes sont créées par une route API serveur, avec validation des champs requis et de l’adresse email.
- Le champ « Lot souhaité » est lié à la table Lots ; le formulaire transmet l’identifiant Airtable du lot choisi.
- Les statuts des lots sont modifiés directement dans Airtable, pas par les visiteurs du site.
- Pour un grand volume de lots, il faudrait ajouter pagination et filtrage côté serveur.
- Avant une mise en production, prévoir une politique de confidentialité adaptée et une protection contre les soumissions automatisées.
