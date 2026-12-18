# QueenBee · Jour 1

TP ITIS sur la modélisation, les requêtes et les index MongoDB. Le jeu pédagogique Sénégal conserve les données de Kolda-03 et ajoute sept sites de démonstration. Les dates sont exprimées en UTC.

## Démarrer et vérifier

Sur une base vide, depuis la racine du dépôt :

```bash
docker compose up -d
./scripts/import_data.sh
docker exec -i queenbee-mongodb mongosh queenbee --quiet --file /dev/stdin < scripts/verify_data.js
./scripts/run_j1.sh
```

Le jeu pédagogique vérifié contient 12 ruches, 12 inspections et 24 mesures. Le benchmark séparé génère 115 200 mesures dans `queenbee_j1`. Sur une base déjà remplie, `./scripts/import_data.sh --add-missing` complète les données existantes.

![VERIFICATION REUSSIE](docs/verification_senegal.png)

## Livrables

| Réf. | Preuve |
|---|---|
| J1-01 | [Vérification des données](docs/verification_senegal.txt) |
| J1-02 | [CRUD d’une inspection](scripts/j1_crud.js) |
| J1-03 | [Requêtes MongoDB](mongo/requetes_j1.js) |
| J1-04 | [Choix de stockage](docs/architecture_choix.md) |
| J1-05 | [Modèle de documents](docs/modele_j1.md) |
| J1-06 | [Générateur de mesures](scripts/generate_measures.js) |
| J1-07 | [Rapport avant et après indexation](docs/rapport_index.md) |
| J1-08 | [Dictionnaire de données](docs/dictionnaire.md) |

Groupe : Mohammed Benbrahim, Firas AYADI, Jamal Eddine AHMED BACHA et Mohamaden YAYA.
