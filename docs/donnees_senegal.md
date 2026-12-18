# Jeu de démonstration · Sénégal

Les sept points ci-dessous reprennent les coordonnées fournies pour le scénario, dans l’ordre GeoJSON **[longitude, latitude]**. Ce sont des repères synthétiques. Les deux ruches existantes de Kolda-03 et leurs relevés restent disponibles pour les tests. Les sites sont référencés par `hives.site` dans le modèle MongoDB.

| Site ajouté | Région du scénario | Point GeoJSON |
|---|---|---|
| Kolda-04 | Kolda | `[-14.9408, 12.8958]` |
| Tambacounda-01 | Tambacounda | `[-13.6672, 13.7689]` |
| Fatick-01 | Fatick / Sine-Saloum | `[-16.4104, 14.3393]` |
| Kaffrine-01 | Kaffrine | `[-15.5461, 14.1033]` |
| Sedhiou-01 | Sédhiou | `[-15.5000, 12.7333]` |
| Kaolack-01 | Kaolack | `[-16.1333, 14.0833]` |
| Ziguinchor-01 | Ziguinchor / Casamance | `[-16.2700, 12.5600]` |

Les appellations régionales évitent d’assimiler chaque repère au centre d’un village. Par exemple, la source de l’Université Assane Seck place Dialacoto vers **[-13.30, 13.3167]**. [Référence géographique](https://rivieresdusud.uasz.sn/xmlui/bitstream/handle/123456789/2413/diop_memoire_2025.pdf?sequence=1#page=18)

Les dates JSON utilisent ISO 8601 avec `Z`. À Dakar sur la période du TP, l’heure civile est UTC+0. Les ruches n’ont pas de champ date dans le modèle. Les inspections et mesures ont un champ `date` converti en BSON Date à l’import. Les agrégations quotidiennes utilisent la journée UTC.

| Base et collection | Volume attendu après import vierge |
|---|---:|
| `queenbee.hives` | 12 |
| `queenbee.inspections` | 12 |
| `queenbee.measures` | 24 |
| `queenbee_j1.hives_benchmark` | 400 |
| `queenbee_j1.measures_benchmark` | 115 200 |

Le benchmark conserve 200 ruches simulées à Kolda-03 pour comparer les exécutions. Ses 200 autres ruches sont réparties sur les sept sites ajoutés. Depuis la racine, `./scripts/import_data.sh --add-missing` complète une base existante sans écraser ses documents. `./scripts/run_j1.sh` régénère le benchmark dans `queenbee_j1`. Le script de vérification des volumes est prévu pour un import vierge avant l’ajout de données par les tests HTTP.
