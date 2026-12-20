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

## Livrables et captures du Jour 1

### J1-01 · Vérification des données

[Voir le fichier](docs/verification_senegal.txt)

![Vérification réussie des ruches, inspections et mesures](docs/verification_senegal.png)

### J1-02 · CRUD d’une inspection

[Voir le fichier](scripts/j1_crud.js)

![Création, consultation, modification et suppression d’une inspection dans mongosh](docs/j1-captures/33-crud-vscode.png)

### J1-03 · Requêtes MongoDB

[Voir le fichier](mongo/requetes_j1.js)

![Résultats des filtres sur les états, le varroa et les champs absents ou nuls](docs/j1-captures/34-requetes.png)

### J1-04 · Choix de stockage

[Voir le fichier](docs/architecture_choix.md)

![Choix de stockage pour les sept concepts métier](docs/j1-captures/39-debat.png)

### J1-05 · Modèle de documents

[Voir le fichier](docs/modele_j1.md)

![Observation imbriquée, ruche et mesure reliées par le code de la ruche](docs/j1-captures/35-modele.png)

### J1-06 · Générateur de mesures

[Voir le fichier](scripts/generate_measures.js)

Cette exécution et celle du [rapport d’index](docs/rapport_index.md) donnent le même résultat en nombre de documents examinés (115 200 avant, 20 après). Les temps varient selon l’exécution.

![Comptage des 115 200 mesures et plans avant et après indexation](docs/j1-captures/37-benchmark.png)

### J1-07 · Rapport avant et après indexation

[Voir le fichier](docs/rapport_index.md)

![Index composé, géospatial et texte présents dans MongoDB](docs/j1-captures/36-index.png)

### J1-08 · Dictionnaire de données

[Voir le fichier](docs/dictionnaire.md)

La capture montre la première version. Le dictionnaire actuel ajoute les responsables proposés et le catalogue Redis prévisionnel.

![Extrait du dictionnaire initial des collections MongoDB](docs/j1-captures/38-dictionnaire.png)

Groupe : Mohammed Benbrahim, Firas AYADI, Jamal Eddine AHMED BACHA et Mohamaden YAYA.
