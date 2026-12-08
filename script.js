const btnpesquisarCNPJ = document.getElementById("btnpesquisar");
const btnlimparCNPJ = document.getElementById("btnlimpar");
const resultadoCNPJ = document.getElementById("resultado");

btnpesquisarCNPJ.addEventListener("click", event =>{
    event.preventDefault(); //Impede que o navegador recarrega a página ao clicar no botão.
    const inputCNPJ = document.getElementById("cnpjinput");
    const valorCNPJ = inputCNPJ.value.trim(); //Lê o texto e remove os espaços.

    if (valorCNPJ === ""){
        alert("Por favor, insira um CPF válido.");
    }

    const url = `https://api.opencnpj.org/${valorCNPJ}`;
    fetch(url) //Dispara uma requisição ao servidor pedindo dados.
        .then(response => response.json()) //converte a resposta em objeto JS 
        .then(data => {
            if(data.erro){
                alert("O CNPJ digitado está inválido!");
                console.error("O CNPJ Digitado está inválido");
            }
            atribuirCampos(data)
        })

        .catch(erro => {
            console.error("Erro ao buscar o CNPJ");
            alert("Erro ao buscar o CNPJ");
        })
});

function atribuirCampos(data) {    
    document.querySelector("#razao_social").value  = data.razao_social;    
    document.querySelector("#nome_fantasia").value  = data.nome_fantasia;    
    document.querySelector("#situacao_cadastral").value  = data.situacao_cadastral;
    document.querySelector("#data_inicio_atividade").value  = data.data_inicio_atividade;
    document.querySelector("#cnae_principal").value  = data.cnae_principal;
    document.querySelector("#codigo_natureza_juridica").value  = data.codigo_natureza_juridica;
    document.querySelector("#uf").value  = data.uf;
    document.querySelector("#municipio").value  = data.municipio;
    document.querySelector("#porte_empresa").value  = data.porte_empresa;
}

btnlimparCNPJ.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector("#cnpjinput").value = "";
    document.querySelector("#razao_social").value = "";
    document.querySelector("#nome_fantasia").value = "";
    document.querySelector("#situacao_cadastral").value = "";
    document.querySelector("#data_inicio_atividade").value = "";
    document.querySelector("#cnae_principal").value = "";
    document.querySelector("#codigo_natureza_juridica").value = "";
    document.querySelector("#uf").value = "";
    document.querySelector("#municipio").value = "";
    document.querySelector("#porte_empresa").value = "";
});