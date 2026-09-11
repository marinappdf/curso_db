
const db = db.getSiblingDB("meubancoteste");

// $set atualiza ou cria um cmapo de um documento
/*
db.alunos.updateOne(
    {
        nome: "Maria"
    },
    {
        $set: {
            idade: 21
        }
    }
);
//*/

/*
// Atualiza vários documentos
db.alunos.updateMany(
    {
        curso: "Engenharia"
    },
    {
        $set: {
            ativo: true
        }
    }
);
//*/

/*
// Remove um documento
db.alunos.deleteOne({
    nome: "Pedro"
});
//*/

/*
// Remove todos os alunos de Administração
db.alunos.deleteMany({
    curso: "Administração"
});
//*/