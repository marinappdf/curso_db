const db = db.getSiblingDB("mongos_UC5");

// Conta documentos
//db.alunos.countDocuments({});

db.alunos.countDocuments({ curso: "IA" });