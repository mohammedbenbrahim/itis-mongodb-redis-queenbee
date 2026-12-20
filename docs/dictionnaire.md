# Dictionnaire des données · Jour 1

Les valeurs des jeux de démonstration sont synthétiques. Le classement ci-dessous s’applique aux données opérationnelles. La répartition des responsabilités ci-dessous est une proposition pour le groupe.

## Collections MongoDB

| Collection | Source opérationnelle | Responsable proposé |
|---|---|---|
| `hives` | Référentiel PostgreSQL/PostGIS | Mohammed Benbrahim |
| `inspections` | Formulaire de terrain | Firas AYADI |
| `measures` | Capteurs IoT | Mohammed Benbrahim |
| `hives_benchmark` | Générateur J1, ruches simulées rattachées aux sites du scénario sénégalais | Jamal Eddine AHMED BACHA |
| `measures_benchmark` | Générateur J1, valeurs synthétiques | Jamal Eddine AHMED BACHA |
| `j1_null_demo` | Script de requêtes, trois témoins synthétiques | Mohamaden YAYA |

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

## Catalogue Redis prévisionnel

Au Jour 1, ce catalogue décrit les usages prévus pour le Jour 3. Les durées et les responsabilités sont proposées pour le TP. Jamal Eddine AHMED BACHA suit les structures Redis et le cache, Firas AYADI les sessions et les limites de l’API, Mohammed Benbrahim les données sources et Mohamaden YAYA la classification et la conservation.

### État, classement, file et cache

| Clé d’exemple | Type | Source et rôle | Durée de vie proposée | Sensibilité |
|---|---|---|---|---|
| `etat:RU-0142` | Hash | Dernière mesure de la ruche dans MongoDB (date, température, humidité, poids) | 1 h après la dernière mise à jour | Interne |
| `risque:Kolda-03` | Sorted set | Classement des codes de ruches du site par score issu des inspections | Sans expiration automatique, retrait des ruches sorties du site | Interne |
| `file:inspections` | List | Identifiants des inspections à traiter après enregistrement | Jusqu’au retrait par le consommateur | Interne |
| `synthese:Kolda-03` | String (JSON) | Résultat du rapport MongoDB par site | 60 à 90 s, invalidation dès l’enregistrement d’une inspection du site | Interne |
| `verrou:synthese:Kolda-03` | String | Identifiant unique du processus qui recalcule la synthèse | 10 s maximum, libération par le propriétaire uniquement | Interne |

### Sessions et protection de l’API

Les exemples utilisent des identifiants fictifs. L’API utilise des identifiants opaques pour les sessions et les jetons, et des empreintes à clé secrète pour les logins et les adresses IP. Les clés et les journaux ne contiennent ni login ni adresse IP en clair, ni jeton complet.

| Clé d’exemple | Type | Source et rôle | Durée de vie proposée | Sensibilité |
|---|---|---|---|---|
| `session:s7f2` | Hash | Session créée par l’API après authentification | 30 min au plus, sans dépasser la validité du jeton | Sensible |
| `revocation:j9a1` | String | Marqueur de révocation associé au jti du jeton | Temps restant avant expiration du jeton | Sensible |
| `echecs:login:a19f` | String (entier) | Échecs de connexion par compte, blocage après 5 échecs | 15 min à partir du premier échec, remise à zéro en cas de succès | Sensible |
| `echecs:ip:b27e` | String (entier) | Échecs de connexion par IP, blocage après 5 échecs | 15 min à partir du premier échec, remise à zéro en cas de succès | Sensible |
| `debit:ip:b27e:20261216T0900Z` | String (entier) | Requêtes de l’API par IP et par minute UTC, plafond de 60 | Jusqu’à la fin de la minute UTC | Sensible |

### Canal d’alertes

À chaque inspection critique, l’API publie une référence interne à l’inspection sur le canal Pub/Sub du site, par exemple `alertes:Kolda-03`. Seuls les abonnés connectés reçoivent le message. Le canal ne stocke aucune clé et n’a donc pas de durée de vie. MongoDB conserve l’inspection.
