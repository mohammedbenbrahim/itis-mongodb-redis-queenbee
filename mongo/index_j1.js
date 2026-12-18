(() => {
  if (db.getName() !== "queenbee_j1") throw new Error("Utiliser la base queenbee_j1.");
  const measures = db.getCollection("measures_benchmark");
  if (measures.countDocuments() !== 115200) throw new Error("Exécuter le générateur.");
  const indexName = "ruche_date_desc";
  if (measures.getIndexes().some(index => index.name === indexName)) {
    measures.dropIndex(indexName);
  }
  function measure(label) {
    const result = measures.find({ ruche_id: "SIM-0142" }).sort({ date: -1 }).limit(20)
      .explain("executionStats");
    const stats = result.executionStats;
    const stages = [];
    for (let stage = stats.executionStages; stage; stage = stage.inputStage) {
      stages.push(stage.stage);
    }
    const row = { version: label, stages, docs: stats.totalDocsExamined,
      keys: stats.totalKeysExamined, returned: stats.nReturned, ms: stats.executionTimeMillis };
    print(JSON.stringify(row));
    return row;
  }

  const before = measure("avant");
  measures.createIndex({ ruche_id: 1, date: -1 }, { name: indexName });
  const after = measure("après");
  if (!before.stages.includes("COLLSCAN") || !after.stages.includes("IXSCAN") ||
      before.returned !== 20 || after.returned !== 20) {
    throw new Error("Résultats ou plans inattendus");
  }

  db.hives.createIndex({ position: "2dsphere" }, { name: "position_2dsphere" });
  print("Recherche géographique dans un rayon de 5 km");
  printjson(db.hives.find({
    position: { $near: {
      $geometry: { type: "Point", coordinates: [-14.95, 12.88] },
      $maxDistance: 5000
    } }
  }, { _id: 0, code: 1, site: 1 }).limit(5).toArray());

  db.inspections.createIndex({ "observations.texte": "text" },
    { name: "observations_texte", default_language: "french" });
  print("Recherche textuelle : frelon");
  const hits = db.inspections.find(
    { $text: { $search: "frelon" } }, { _id: 0, ruche_id: 1, etat: 1 }
  ).toArray();
  if (hits.length === 0) throw new Error("Aucun résultat textuel");
  printjson(hits);
})();
