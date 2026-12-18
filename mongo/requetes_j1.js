(() => {
  // 1. Comparaison numérique sur les mesures.
  print("1. Mesures à partir de 35 °C");
  printjson(db.measures.find({ temperature: { $gte: 35 } }).limit(5).toArray());

  // 2. Sélection de deux états.
  print("2. Inspections critiques ou à surveiller");
  printjson(db.inspections.find({ etat: { $in: ["critique", "surveillance"] } }).toArray());

  // 3. Le type et le niveau doivent appartenir à la même observation.
  print("3. Inspections avec une observation varroa de niveau ≥ 5");
  printjson(db.inspections.find({
    observations: { $elemMatch: { type: "varroa", niveau: { $gte: 5 } } }
  }).toArray());

  // 4. Projection, tri décroissant et limite.
  print("4. Trois dernières mesures de RU-0142");
  printjson(db.measures.find(
    { ruche_id: "RU-0142" },
    { _id: 0, date: 1, poids_kg: 1 }
  ).sort({ date: -1 }).limit(3).toArray());

  // 5. Deux champs témoins explicites permettent de comparer absent, null et renseigné.
  const fixtures = db.getCollection("j1_null_demo");
  for (const sample of [{ _id: "absent" }, { _id: "null", x: null }, { _id: "renseigne", x: 8 }]) {
    fixtures.replaceOne({ _id: sample._id }, sample, { upsert: true });
  }
  const ids = query => fixtures.find(query).sort({ _id: 1 }).toArray().map(row => row._id);
  printjson({ "x: null": ids({ x: null }), "existe": ids({ x: { $exists: true } }),
    "absent": ids({ x: { $exists: false } }), "null BSON": ids({ x: { $type: "null" } }) });
})();
