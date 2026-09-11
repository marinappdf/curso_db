// criando índice
const db = db.getSiblingDB("teste");

/*
// Cria índice para buscas por nome
db.alunos.createIndex({
    nome: 1
});

db.alunos.getIndexes();
//*/

// Aggregate
/*
// Agrupa por curso -> JOIN
db.alunos.aggregate([
    {
        $group: {
            _id: "$curso",
            total: {
                $sum: 1
            }
        }
    }
]);
//*/