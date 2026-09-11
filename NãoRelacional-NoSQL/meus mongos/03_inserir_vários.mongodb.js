const db = db.getSiblingDB("mongos_UC5");

// Insere vários documentos
db.alunos.insertMany(
    [
    {
        nome: "Cesar",
        idade: 51,
        curso: "MBA em IA"
    },

    {
        nome: "Lucas",
        idade: 20,
        curso: "Engenharia Elétrica"
    },
    {
        nome: "Jorge",
        idade: 17,
        curso: "Programação"
    }
]);
