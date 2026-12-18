# Modèle de documents QueenBee

```mermaid
erDiagram
  SITE ||--o{ HIVE : "site → code site"
  HIVE ||--o{ INSPECTION : "ruche_id → code"
  HIVE ||--o{ MEASURE : "ruche_id → code"
  INSPECTION ||--o{ OBSERVATION : "tableau BSON imbriqué"
```

```javascript
// hives
{ code: "RU-0142", site: "Kolda-03", espece: "Apis mellifera", actif: true,
  tags: ["ombre"], position: { type: "Point", coordinates: [-14.95, 12.88] } }

// inspections
{ ruche_id: "RU-0142", date: ISODate("2026-12-16T09:00:00Z"), etat: "bon",
  observations: [
    { type: "couvain", etat: "compact" },
    { type: "varroa", niveau: 2, photos: ["varroa_0142.jpg"] },
    { type: "note", texte: "Présence de frelons à surveiller." }
  ] }

// measures
{ ruche_id: "RU-0142", date: ISODate("2026-12-16T08:00:00Z"),
  temperature: 34.5, humidite: 65, poids_kg: 28.4 }
```

**Inspections.** Une inspection est l’unité de lecture et d’écriture de terrain. Le tableau imbrique les observations de forme variable et les références aux photos, ce qui permet de charger l’inspection en une lecture et de la modifier atomiquement. Bornes proposées pour la validation ultérieure : 50 observations par inspection, 5 références de photo par observation et 2 000 caractères par note. Un modèle SQL équivalent utiliserait des tables `inspections`, `observations` et `photos`, reliées par des clés étrangères. Il faciliterait les contraintes et les requêtes transversales par observation, avec des jointures pour reconstituer le formulaire.

**Mesures.** Un document à cinq champs métier par relevé garde une taille bornée et permet l’écriture par événement ainsi que la lecture chronologique par ruche. Un regroupement horaire (4 relevés) ou journalier (96 relevés) réduirait le nombre de documents, avec des mises à jour répétées sur le même document et une gestion plus complexe des arrivées tardives. En SQL, une ligne par relevé avec clé étrangère vers la ruche et index sur le couple ruche/date permettrait la même forme de requête. À 400 ruches, la cadence cible représente 38 400 relevés par jour.

**Ruches et sites.** `ruche_id` référence le code de la ruche. `hives.site` référence le code d’un site géré dans PostgreSQL. Plusieurs ruches partagent un site. Référencer évite de dupliquer ses attributs et laisse les modifications du site au système de référence. Le cache local des ruches conserve leurs coordonnées pour la recherche de proximité. Ces références sont logiques dans MongoDB et devront être contrôlées à l’intégration.
