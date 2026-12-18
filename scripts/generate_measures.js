(() => {
  if (db.getName() !== "queenbee_j1") throw new Error("Utiliser la base queenbee_j1.");
  const measures = db.getCollection("measures_benchmark");
  const hives = db.getCollection("hives_benchmark");
  const sites = [
    { code: "Kolda-04", coordinates: [-14.9408, 12.8958] },
    { code: "Tambacounda-01", coordinates: [-13.6672, 13.7689] },
    { code: "Fatick-01", coordinates: [-16.4104, 14.3393] },
    { code: "Kaffrine-01", coordinates: [-15.5461, 14.1033] },
    { code: "Sedhiou-01", coordinates: [-15.5, 12.7333] },
    { code: "Kaolack-01", coordinates: [-16.1333, 14.0833] },
    { code: "Ziguinchor-01", coordinates: [-16.27, 12.56] }
  ];
  const hiveOperations = [];
  // Les jours civils de Dakar sur cette période sont exprimés en UTC, avec le suffixe Z.
  const start = Date.parse("2026-12-13T00:00:00Z");
  const hiveCount = 400;
  const samplesPerHive = 96 * 3;
  for (let hive = 1; hive <= hiveCount; hive++) {
    const code = "SIM-" + String(hive).padStart(4, "0");
    const site = hive % 2 === 1
      ? { code: "Kolda-03", coordinates: [-14.95, 12.88] }
      : sites[(hive / 2 - 1) % sites.length];
    hiveOperations.push({ replaceOne: {
      filter: { _id: code },
      replacement: {
        _id: code,
        code,
        site: site.code,
        espece: "Apis mellifera",
        actif: true,
        tags: ["simulation"],
        position: { type: "Point", coordinates: site.coordinates }
      },
      upsert: true
    } });
    const operations = [];
    for (let sample = 0; sample < samplesPerHive; sample++) {
      const id = code + "-" + sample;
      operations.push({ replaceOne: {
        filter: { _id: id },
        replacement: {
          _id: id,
          ruche_id: code,
          date: new Date(start + sample * 15 * 60 * 1000),
          temperature: 30 + ((hive + 3 * sample) % 70) / 10,
          humidite: 50 + ((2 * hive + sample) % 31),
          poids_kg: 20 + ((hive + 2 * sample) % 150) / 10
        },
        upsert: true
      } });
    }
    measures.bulkWrite(operations, { ordered: false });
  }
  hives.bulkWrite(hiveOperations, { ordered: false });
  const count = measures.countDocuments();
  if (count !== hiveCount * samplesPerHive) throw new Error("Comptage inattendu: " + count);
  print("Mesures générées : " + count);
  printjson(hives.aggregate([
    { $group: { _id: { site: "$site", position: "$position" }, ruches: { $sum: 1 } } },
    { $sort: { "_id.site": 1 } }
  ]).toArray());
})();
