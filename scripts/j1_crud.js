(() => {
  const fixtures = [
    { code: "J1-DEMO-001", site: "Kolda-03", espece: "Apis mellifera", actif: true, tags: ["ombre"], position: { type: "Point", coordinates: [-14.951, 12.881] } },
    { code: "J1-DEMO-002", site: "Kolda-03", espece: "Apis mellifera", actif: false, tags: ["soleil"], position: { type: "Point", coordinates: [-14.970, 12.900] } },
    { code: "J1-DEMO-003", site: "Daloa-01", espece: "Apis mellifera", actif: true, tags: ["proche-eau", "vallée"], position: { type: "Point", coordinates: [-6.45, 6.87] } }
  ];
  for (const hive of fixtures) {
    db.hives.updateOne({ _id: hive.code }, { $setOnInsert: hive }, { upsert: true });
  }
  printjson(db.hives.find({ _id: { $in: fixtures.map(hive => hive.code) } }).toArray());

  const { insertedId } = db.inspections.insertOne({
    ruche_id: fixtures[0].code,
    date: new Date("2026-12-16T12:00:00Z"),
    etat: "bon",
    observations: [{ type: "note", texte: "Exercice Jour 1" }]
  });
  const filter = { _id: insertedId };
  try {
    print("Inspection créée et consultée");
    printjson(db.inspections.findOne(filter));
    const updated = db.inspections.updateOne(filter, { $set: { etat: "surveillance" } });
    if (updated.modifiedCount !== 1) throw new Error("Échec de la modification");
    print("Inspection après modification");
    printjson(db.inspections.findOne(filter));
  } finally {
    const deleted = db.inspections.deleteOne(filter);
    if (deleted.deletedCount !== 1) throw new Error("Échec de la suppression");
    print("Inspection supprimée (deleteOne)");
  }
})();
