# Dictionnaire des données · Jour 1

Les valeurs des jeux de démonstration sont synthétiques. Le classement ci-dessous s’applique aux données opérationnelles. Le groupe doit renseigner les noms des responsables avant remise définitive.

| Collection | Source opérationnelle | Responsable proposé |
|---|---|---|
| `hives` | Référentiel PostgreSQL/PostGIS | Référent données/terrain |
| `inspections` | Formulaire de terrain | Référent qualité terrain |
| `measures` | Capteurs IoT | Référent télémétrie |
| `hives_benchmark` | Générateur J1, ruches simulées rattachées aux sites du scénario sénégalais | Référent performance |
| `measures_benchmark` | Générateur J1, valeurs synthétiques | Référent performance |
| `j1_null_demo` | Script de requêtes, trois témoins synthétiques | Référent données |

| Collection | Champ | Type BSON | Description | Exemple | Sensibilité |
|---|---|---|---|---|---|
| `hives`, `inspections`, `measures` | `_id` | ObjectId ou chaîne | Identifiant technique du document | `j1-seed-0` | Interne |
| `hives_benchmark` | `_id` | Chaîne | Code stable d’une ruche simulée | `SIM-0142` | Test |
| `measures_benchmark` | `_id` | Chaîne | Code de la ruche simulée et numéro du relevé | `SIM-0142-287` | Test |
| `hives` | `code` | Chaîne | Code stable d’une ruche | `RU-0142` | Interne |
| `hives` | `site` | Chaîne | Référence au site | `Kolda-03` | Interne |
| `hives` | `espece` | Chaîne | Espèce de la colonie | `Apis mellifera` | Interne |
| `hives` | `actif` | Booléen | Indicateur de suivi actif | `true` | Interne |
| `hives` | `tags` | Tableau de chaînes | Caractéristiques du terrain | `["ombre"]` | Interne |
| `hives` | `position` | Document GeoJSON | Position précise de la ruche | `{type: "Point", coordinates: [-14.95, 12.88]}` | Sensible |
| `hives` | `position.type` | Chaîne | Type de géométrie | `Point` | Interne |
| `hives` | `position.coordinates` | Tableau de deux nombres | Longitude puis latitude en degrés | `[-14.95, 12.88]` | Sensible |
| `inspections` | `ruche_id` | Chaîne | Référence vers `hives.code` | `RU-0142` | Interne |
| `inspections` | `date` | Date | Horodatage UTC de l’inspection | `2026-12-16T09:00:00Z` | Interne |
| `inspections` | `etat` | Chaîne | État global relevé | `surveillance` | Interne |
| `inspections` | `observations` | Tableau de documents | Relevés joints à l’inspection | `[{type: "couvain", etat: "compact"}]` | Sensible selon contenu |
| `inspections` | `observations.type` | Chaîne | Variante du relevé | `couvain`, `varroa`, `note` | Interne |
| `inspections` | `observations.etat` | Chaîne conditionnelle | État du couvain | `compact` | Interne |
| `inspections` | `observations.niveau` | Nombre entier | Niveau observé pour le varroa | `2` | Interne |
| `inspections` | `observations.photos` | Tableau de chaînes | Références de fichiers photo | `["varroa_0142.jpg"]` | Sensible, potentiellement personnel |
| `inspections` | `observations.texte` | Chaîne conditionnelle | Note libre | `Présence de frelons` | Sensible, potentiellement personnel |
| `measures`, `measures_benchmark` | `ruche_id` | Chaîne | Code de la ruche, simulé pour le benchmark | `RU-0142`, `SIM-0142` | Interne |
| `measures`, `measures_benchmark` | `date` | Date | Horodatage UTC du relevé | `2026-12-16T08:00:00Z` | Interne |
| `measures`, `measures_benchmark` | `temperature` | Nombre | Température interne en °C | `34.5` | Interne |
| `measures`, `measures_benchmark` | `humidite` | Nombre | Humidité relative en % | `65` | Interne |
| `measures`, `measures_benchmark` | `poids_kg` | Nombre | Poids en kg | `28.4` | Interne |
| `j1_null_demo` | `_id`, `x` | Chaîne, champ absent/null/entier | Témoins de la requête sur null et existence | `{_id: "null", x: null}` | Test |

Les autres champs de `hives_benchmark` reprennent ceux de `hives`. Les coordonnées du benchmark sont des points de site simulés en GeoJSON, dans l’ordre longitude puis latitude. Les cinq champs métier des mesures sont `ruche_id`, `date`, `temperature`, `humidite` et `poids_kg`.

La position précise peut faciliter un vol. Une photo ou une note libre peut identifier une personne ou révéler un emplacement. Les mesures seules sont des données de suivi interne. L’identité de l’apiculteur relève du référentiel utilisateurs et constitue une donnée personnelle.
