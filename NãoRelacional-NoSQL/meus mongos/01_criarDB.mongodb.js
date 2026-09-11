/*
Playground executa scripts isolados, então precisamos rodar todo o contexto para ver funcionar.
Enquanto não instalarmos o mongosh no computador, vamos ficar rodando essa versão bebê.
Como ele não altera o ocntexto global, apenas o contexto do script executado,
o use() não altera a config. de db permanentemente.
Para driblar isso, vamos ter que usar algumas gambiarras.
*/

// Obtém uma referência para o banco desejado
const db = db.getSiblingDB("mongos_UC5");

// Mostra o nome do banco no playground
db.getName();

// Imprimir o nome no console do vscode/terminal
// tipo um print do python
//console.log(db.getName());

// Para saber o nome das coleções
//db.getCollectionNames()

// Para selecionar uma coleção (vai dar erro, não tem nenhuma)
//db.getCollection()



