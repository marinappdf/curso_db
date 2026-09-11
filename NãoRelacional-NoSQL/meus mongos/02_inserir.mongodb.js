// Referência ao banco
const db = db.getSiblingDB("mongos_UC5");

/*
// Insere um documento
// USE(mydb)
// INSERT mydb . . . listar as colunas e valores
db.alunos.insertOne({
    nome: "Amadeu",
    idade: 21,
    curso: "Técnico de Informática em IA"
});
/*/

/*
db.Pizza.insertOne({
    nome: "Chocolate Branco",
    Qtd: 3,
    Vencimento: "10/09"
});
//*/


// Vamos ver eles em ctrl+B
// . . .

// vamos ver a coleção

// Para saber o nome das coleções
// db.getCollectionNames()
//const lista_colecoes = db.getCollectionNames()
//console.log(lista_colecoes[1])

// Para selecionar uma coleção (vai dar erro, não tem nenhuma)

//db.getCollection('alunos')
//db.getCollection(lista_colecoes[0])

// Vejam, isso é um objeto manipulável
//db.alunos.dataSize()

// Deixa eu acessar essa coleção e ver seus itens
db.alunos.find();
// SELECT * FROM alunos
