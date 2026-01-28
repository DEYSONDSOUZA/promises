// introducao a promises
const espera = milisegundos => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve();
        }, milisegundos);
    });
}
const init = () => {
    console.log("Programa iniciou");
    espera(1000).then(() =>{
        console.log("Espere 1 segundo");
    })
}
// Não altere
init();




// busca simulada utilizando random de tempo de espera
const BuscaSimulada = () => {
    return new Promise(resolve => {
        const min = 1;
        const max = 3;
        const rand = Math.floor(Math.random() * (max - min + 1)) + min;
        setTimeout(() => {
            resolve();
        }, rand * 1000);
    });
}
const init2 = () => {
    BuscaSimulada().then(() => {
        console.log("busca simulada completa");
    })
}
// Não altere
init2();



// resolvendo dados
const obterTemperaturaEm = (cidade) => {
    return new Promise((resolve, reject) => {
        if (!cidade || typeof cidade !== "string") {
            reject("A cidade deve ser uma string");
        }
        if (!["florianópolis", "tóquio"].includes(cidade.toLowerCase())) {
            reject("A cidade deve ser Florianópolis ou Tóquio");
        }
        // simula request
        setTimeout(() => {
            if (cidade.toLowerCase() === "florianópolis") {
                resolve("Nublado");
            }
            if (cidade.toLowerCase() === "tóquio") {
                resolve("Ensolarado");
            }
        }, 1000);
    });
};
const logDescricaoTempo = nomeCidade => {
    obterTemperaturaEm(nomeCidade).then(descricao =>{
        console.log(descricao)
    })
}
// Não altere
logDescricaoTempo("Florianópolis"); // irá logar "Nublado"
logDescricaoTempo("Tóquio"); // irá logar "Ensolarado"



// utilizando resolve(then) e reject(catch)
const buscaSimulada = endpoint => {
    // TODO: implemente buscaSimulada()
    return new Promise((resolve, reject) => {
      if(endpoint === "status-voo" && endpoint === "detalhes-usuarios"){
        setTimeout(() =>{
          resolve(dados);
        },1000)
      } return reject("endpoint não suportado")

    })
}
// Não altere
buscaSimulada("status-voo")
  .then((dados) => {
    console.log(dados);
  })
  .catch(error => {
    console.error(error);
  });
buscaSimulada("detalhes-usuarios")
  .then((dados) => {
    console.log(dados);
  })
  .catch(error => {
    console.error(error);
  });



// falhas depois de um tempo    
// TODO: implemente falharDepois(milissegundos)
const falharDepois = (milissegundos) =>{
    return new Promise(reject =>{
        setTimeout(()=>{
            reject(`Você me pediu para falhar depois de ${milissegundos}ms e eu falhei!`);
        },1500)
    });
};
// Não altere
falharDepois(1500).catch(error => {
    console.error(error); // "Você me pediu para falhar depois de 1500ms e eu falhei!"
});