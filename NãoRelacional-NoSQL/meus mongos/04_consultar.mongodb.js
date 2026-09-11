const db = db.getSiblingDB("mongos_UC5");


// Busca apenas um documento
//db.Pizza.findOne({ nome: "Aspas Coração" });

// Retorna todos os documentos
//db.alunos.find({});

// Filtrar
// Alunos de 20 anos
/*
db.alunos.find({ 
    idade: { $lt: 20 }
});
//*/

/* Operadores de igualdade
$gt   maior que >
$gte  maior ou igual >=
$lt   menor que <
$lte  menor ou igual <=
$eq   igual ==
$ne   diferente != <>
$in   está na lista in
*/

/*
db.alunos.find({
    curso: {
        $in: ["IA", "Economia"]
    }
});
//*/
/*
// Limitar: Retorna apenas dois documentos
db.alunos.find({ 
    idade: { $lt: 20 },
    curso: { $eq: "Marketing" }
}).limit(2);
//*/

// Projeção
///*
// Projeção é mostrar apenas parte do documento
// SELECT nome, idade FROM clientes
// 1 = mostrar
// 0 = ocultar
// Retorna apenas nome e curso

db.alunos.find(
                {    
                    curso: 
                        { 
                            $in: ["IA", "Técnico em Informática em IA"]
                        }
                },
                {
                    nome: 1,
                    idade: 1,
                    _id: 0
                }
);
//*/