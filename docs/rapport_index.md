# Rapport d’index · Jour 1

Le générateur produit **115 200 mesures BSON** dans `queenbee_j1.measures_benchmark` à raison de 400 ruches × 96 relevés par jour × 3 jours. Les codes `SIM-xxxx` référencent les ruches de `hives_benchmark`. Le jeu compte 200 ruches simulées à Kolda-03 et 200 réparties sur les sept sites supplémentaires du [scénario Sénégal](donnees_senegal.md). Les mesures conservent les cinq champs métier du dépôt, en plus de `_id`.

## Comparaison avant et après

Sur MongoDB 7 dans un conteneur de test, `mongo/index_j1.js` évalue la même requête sur la même collection avant et après création de l’index composé.

```javascript
db.measures_benchmark.find({ ruche_id: "SIM-0142" })
  .sort({ date: -1 }).limit(20).explain("executionStats")
```

| Phase | Étapes du plan, de la racine vers la lecture | Documents examinés | Clés examinées | Documents retournés | Temps serveur |
|---|---|---:|---:|---:|---:|
| Avant | `SORT → COLLSCAN` | 115 200 | 0 | 20 | 25 ms |
| Après | `LIMIT → FETCH → IXSCAN` | 20 | 20 | 20 | 1 ms |

L’égalité sur `ruche_id` cible une plage de l’index `{ ruche_id: 1, date: -1 }` déjà triée par date décroissante. MongoDB lit donc les 20 documents demandés sans étape de tri. Cette exécution a examiné **5 760 fois moins de documents** après l’ajout de l’index. Les durées varient avec la charge et le cache. L’index coûte de l’espace et doit être maintenu à l’écriture.

## Index géographique et texte

- `2dsphere` sur `hives.position`. Avec les données fournies, `$near` retourne notamment RU-0142, RU-0143 et la nouvelle ruche RU-0401 dans un rayon de 5 km autour de `[-14.95, 12.88]`.
- Index texte français sur `inspections.observations.texte`. La recherche `$text` du terme `frelon` retrouve l’inspection de RU-0142.

Le [journal de vérification](verification_benchmark_senegal.txt) contient les compteurs, les plans enregistrés, les résultats des deux recherches et la liste des index effectivement créés.
