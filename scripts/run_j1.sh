#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
database=queenbee_j1
container=${MONGO_CONTAINER:-queenbee-mongodb}

run_mongo() {
  docker exec -i "$container" mongosh "$database" --quiet --file /dev/stdin < "$1"
}

# Copier les trois jeux sources dans la base de travail sans toucher à queenbee.
for name in hives inspections measures; do
  {
    printf 'const seed = '
    cat "data/$name.json"
    printf ';\n'
    printf 'const collection = db.getCollection("%s");\n' "$name"
    cat <<'JS'
seed.forEach((doc, index) => {
  if (doc.date) doc.date = new Date(doc.date);
  const id = "j1-seed-" + index;
  collection.updateOne({ _id: id }, { $setOnInsert: doc }, { upsert: true });
});
JS
  } | docker exec -i "$container" mongosh "$database" --quiet --file /dev/stdin
done
run_mongo scripts/j1_crud.js
run_mongo mongo/requetes_j1.js
run_mongo scripts/generate_measures.js
run_mongo mongo/index_j1.js
