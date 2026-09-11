// 1. Create (criar):)
// a. Criar o banco de dados biblioteca_online.

//use("blib")
const db = db.getSiblingDB("blib");
//const nomeDB = db.getName();
//console.log("O nome do banco de dados é", nomeDB)

// b. Criar a collection livros.

/*
Para criar, basta usar o comando de inserir.
Eu poderia já adicionar alguns documentos,
mas fiz assim apenas para mostrar que é possível //*/

const db = db.getSiblingDB("blib");
db.livros.insertOne({})

// É possível apenas criar, sem inserir, com
const db = db.getSiblingDB("blib");
db.createCollection("livros")

// Podemos também configurar o comportamento com o parâmetro options
// Ver mais em https://www.mongodb.com/pt-br/docs/manual/reference/method/db.createCollection

// Por fim, podemos ver as coleções inseridas com 

const db = db.getSiblingDB("blib");
db.getCollectionNames();


// c. Inserir 1 documento um livro.

// Antes, sobre datas
const d = new Date(Date.UTC(2026, 1, 1));
console.log(d.getFullYear()); // 2026

//

const db = db.getSiblingDB("blib");
db.livros.insertOne({
    titulo:"Orçamento sem falhas",
    autor:"Nath Finanças",
    ano_de_publicacao:new Date(Date.UTC(2021, 1, 1)).getFullYear(),
    genero:"",
    pags:"128",
    editora:"Intrínseca",
    disponiel: true,
    avaliacao: 10,
    palavras_chave: [ "Auditoria", "Indústrias e Profissões Contabilidade Specialties", "Teoria da Contabilidade"],
}) //*/

//Posso verificar se foi corretamente inserido com 
const db = db.getSiblingDB("blib");
db.livros.find()

// d. Inserir vários documentos de uma só vez (pelo menos 3 livros).

const db = db.getSiblingDB("blib");

db.livros.insertMany(
    [
        {
        titulo: "Things Fall Apart",
        autor:"Chinua Achebe",
        ano_de_publicacao: new Date(Date.UTC(1956, 1, 1)).getFullYear(),
        genero: "Histórico",
        pags: 209,
        editora: "	Heinemann",
        disponiel: false,
        avaliacao: 9.8 ,
        palavras_chave: ["Nigéria", "Decolonial", "Drama" ]
        },
            {
        titulo: "The Devil to Pay in the Backlands",
        autor: "João Guimarães Rosa",
        ano_de_publicacao: new Date(Date.UTC(2021, 1, 1)).getFullYear(),
        genero: "Novela",
        pags:494,
        editora:"José Olympio",
        disponiel: true,
        avaliacao: 8.0,
        palavras_chave: ["Sertão", "LGBT", "Morte", "Guerrilha"]
        },
            {
        titulo: "One Hundred Years of Solitude",
        autor: "Gabriel Garcia Marquez",
        ano_de_publicacao: new Date(Date.UTC(1977, 1, 1)).getFullYear(),
        genero: [ "Magic realism", "family saga"],
        pags:417,
        editora: [ "Editorial Sudamericana", "Harper & Row (US)", "Jonathan Cape (UK)"],
        disponiel: false,
        avaliacao: 9.5 ,
        palavras_chave: ["Família", "Mistério", "Realidade fantástica"]
    }]) //*/



// e. Verificar todos os documentos cadastrados.

const db = db.getSiblingDB("blib");
db.livros.find()

// f. Contar quantos documentos existem na collection

const db = db.getSiblingDB("blib");

let qtd = db.livros.countDocuments();
console.log("Total de cadastros:", qtd)

// 2. Read (consultas): 

//a. Listar todos os livros. 

const db = db.getSiblingDB("blib");
db.livros.find()

const db = db.getSiblingDB("blib");
db.livros.find({}, {titulo:1, _id:0})

//b. Exibir apenas título e autor. 

const db = db.getSiblingDB("blib");
let titulos = db.livros.find({}, {titulo:1, autor:1 , _id:0}).toArray()

console.log(titulos)


const db = db.getSiblingDB("blib");
let titulos = db.livros.find({}, {titulo:1, autor:1 , _id:0}).toArray()

console.log(titulos[3]);


const db = db.getSiblingDB("blib");
let titulos = db.livros.find({}, {titulo:1, autor:1 , _id:0}).toArray()

titulos.forEach(element => {console.log(element.titulo)});

//c. Buscar livros de um determinado autor. 

const db = db.getSiblingDB("blib");

db.livros.find({autor: { $eq: "Nath Finanças" } })
//
const db = db.getSiblingDB("blib");

autor = 'Nath Finanças'
let resultado = db.livros.find({autor: { $eq: autor } }).toArray()

console.log(resultado)
//
const db = db.getSiblingDB("blib");
autor = 'Nath Finanças'
let resultado = db.livros.find({autor: { $eq: autor } }).toArray()
//
const db = db.getSiblingDB("blib");

autor = 'Nath Finanças'
let resultado = db.livros.find({autor: { $eq: autor } }).toArray()

console.log("Livros de " + autor)
resultado.forEach(element => {console.log(element.resultado)});

//d. Buscar livros publicados após um determinado ano. 

ano = new Date(Date.UTC(2000, 1, 1)).getFullYear();
console.log(ano)

const db = db.getSiblingDB("blib");

db.livros.find({ano_de_publicacao: { $gt: ano } });
//

ano = new Date(Date.UTC(2000, 1, 1)).getFullYear();
console.log(ano)

ano = new Date(Date.UTC(2000, 1, 1)).getFullYear();
console.log(ano)

const db = db.getSiblingDB("blib");

let resultado = db.livros.find({ ano_de_publicacao: { $gt: ano } }).toArray();

console.log(resultado[1]);
//console.log(resultado[1]["autor"]);
//console.log("Ano de publicação " + ano.toString() )
//resultado.forEach(element => {console.log(element["titulo"] + ", " + element['autor'] )});

//e. Listar livros ordenados pelo ano. 

ano = new Date(Date.UTC(2000, 1, 1)).getFullYear();
console.log(ano)

const db = db.getSiblingDB("blib");
db.livros.find().sort({ ano_de_publicacao: 1 });
//

const db = db.getSiblingDB("blib");
db.livros.find({}, {titulo:1, autor:1 , ano_de_publicacao:1, _id:0}).sort({ ano_de_publicacao: 1 });
//

const db = db.getSiblingDB("blib");
let = resultado = db.livros.find({}, {titulo:1, autor:1 , ano_de_publicacao:1, _id:0}).sort({ ano_de_publicacao: 1 }).toArray() ;
resultado.forEach( element => { if (element["ano_de_publicacao"] !==  "") {console.log( element["ano_de_publicacao"] + ", " + element["titulo"] + " de " + element['autor'] )}});

//f. Encontrar livros com preço maior que um valor. 
//Similar a e

//g. Exibir livros que não estejam disponíveis para empréstimo. 

const db = db.getSiblingDB("blib");

let d  = true;
db.livros.find({disponiel:{ $eq: d } });
 
// 3.Update (atualizações): 
// a.Alterar o preço de um livro específico -> trocar o estado de disponível 

const db = db.getSiblingDB("blib");

db.livros.updateOne({_id: ObjectId('6aa1f1f0283584c2ef78c762')},
                    {$set: {disponivel: false}});

//

const db = db.getSiblingDB("blib");
let id = ObjectId('6aa1f1f0283584c2ef78c762');
db.livros.find({_id: id},{disponivel:1});

// b.Atualizar a avaliação de um livro.
const db = db.getSiblingDB("blib");

let id = ObjectId('6aa1f1f0283584c2ef78c762');
db.livros.updateOne({_id: id},{$set: {avaliacao: 8}});
db.livros.find({_id: id});


// c. Remover uma palavra-chave existente. 
const db = db.getSiblingDB("blib");

let id = ObjectId('6aa1f1f0283584c2ef78c762');
db.livros.updateOne(
  {_id: id},
  { $pull: { palavras_chave: "Teoria da Contabilidade" } }
)
db.livros.find({_id: id});

// 4. Delete (exclusão): 
// a. Excluir um livro pelo título. 
const db = db.getSiblingDB("blib");

db.livros.deleteOne({ titulo: 'Orçamento sem falhas' });

db.livros.find({titulo: "Orçamento sem falhas"}).count() ;

// b.Excluir todos os livros indisponíveis. 
const db = db.getSiblingDB("blib");
let estado = false 
db.livros.deleteOne({ disponivel: estado });

db.livros.find({disponivel:estado}).count() ;


// Antes de deletar tudo, quero mostrar algumas coisas
const db = db.getSiblingDB("blib");
db.stats();

// Aggregate -> Join

// Agrupa por curso -> JOIN
const db = db.getSiblingDB("blib");
db.livros.aggregate([{$group: 
                            {_id: "$avaliacao",
                            total: {$sum: 1}}}]);

//

const db = db.getSiblingDB("blib");
let resultado = db.livros.aggregate([{$group: 
                            {_id: "$avaliacao",
                            total: {$sum: 1}}}]
                        ).toArray();
//console.log(resultado)

resultado.forEach( element => console.log( element["_id"] + ": " + element['total']));


// c. Limpar completamente a collection.

const db = db.getSiblingDB("blib");
db.livros.deleteMany({});