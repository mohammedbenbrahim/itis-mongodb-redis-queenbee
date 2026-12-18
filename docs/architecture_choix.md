# Jour 1 · Choix de stockage

| Concept | Choix | Justification |
|---|---|---|
| Utilisateurs | PostgreSQL | Les comptes sont peu volumineux et lus à chaque connexion. Les rôles, les coopératives et les droits justifient des clés étrangères, des contraintes et des transactions. |
| Ruches | PostgreSQL/PostGIS, projection MongoDB | Le référentiel d’environ 400 ruches, fréquemment lu par site, garantit le rattachement au site et l’unicité des codes. La projection MongoDB fournit les données utiles aux inspections et à la recherche de proximité. |
| Sites | PostgreSQL/PostGIS | Les sites changent peu et servent de filtre aux tableaux de bord. Identités et géométries partagées justifient un référentiel commun et un index spatial. |
| Mesures | MongoDB | Environ 38 400 relevés par jour à cadence nominale. Les documents courts arrivent régulièrement. L’index ruche/date dessert les lectures chronologiques. La ruche est référencée par son code stable. |
| Inspections | MongoDB | Les inspections sont moins fréquentes que les mesures. Une fiche est lue en bloc avec ses observations de structure variable et ses références photo. Le code relie la fiche à la ruche. |
| Récoltes | PostgreSQL | Événements périodiques et bilans par site ou coopérative. Les quantités structurées, les jointures et les mises à jour transactionnelles conviennent au modèle relationnel. |
| Alertes | Redis Pub/Sub, inspection source dans MongoDB | L’alerte est une notification ponctuelle dont les abonnés ont besoin immédiatement. Le canal par site diffuse une référence à l’inspection. Un historique des envois demanderait un stockage durable dédié. |

PostgreSQL porte les référentiels et les relations métier. MongoDB sert les lectures par fiche et les séries de mesures. Redis diffuse les notifications à faible latence.
