document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('userForm');
    const cepInput = document.getElementById('cep');

    // Função para preencher o formulário com os dados do CEP
    const preencherFormulario = (endereco) => {
        document.getElementById('rua').value = endereco.logradouro;
        document.getElementById('bairro').value = endereco.bairro;
        document.getElementById('cidade').value = endereco.localidade;
        document.getElementById('estado').value = endereco.uf;
    };

    // Função para buscar o endereço pelo CEP
    const buscarEndereco = async (cep) => {
        try {
            const response = await fetch(`//viacep.com.br/ws/${cep}/json/`);
            const data = await response.json();
            if (!data.erro) {
                preencherFormulario(data);
            } else {
                alert('CEP não encontrado.');
            }
        } catch (error) {
            console.error('Erro ao buscar o endereço:', error);
            alert('Erro ao buscar o endereço. Verifique o CEP e tente novamente.');
        }
    };

    // Evento para quando o campo CEP perde o foco
    cepInput.addEventListener('blur', () => {
        const cep = cepInput.value.replace(/\D/g, ''); // Remove caracteres não numéricos
        if (cep.length === 8) {
            buscarEndereco(cep);
        }
    });

    // Função para salvar os dados no localStorage
    const salvarDados = () => {
        const dados = {
            nome: document.getElementById('nome').value,
            cep: document.getElementById('cep').value,
            rua: document.getElementById('rua').value,
            bairro: document.getElementById('bairro').value,
            cidade: document.getElementById('cidade').value,
            estado: document.getElementById('estado').value,
        };
        localStorage.setItem('dadosUsuario', JSON.stringify(dados));
    };

    // Função para carregar os dados do localStorage
    const carregarDados = () => {
        const dadosSalvos = localStorage.getItem('dadosUsuario');
        if (dadosSalvos) {
            const dados = JSON.parse(dadosSalvos);
            document.getElementById('nome').value = dados.nome;
            document.getElementById('cep').value = dados.cep;
            buscarEndereco(dados.cep); // Preenche o restante dos campos
        }
    };

    // Evento de envio do formulário
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Impede o envio do formulário
        salvarDados();
        alert('Dados salvos com sucesso!');
    });

    // Carrega os dados ao carregar a página
    carregarDados();
});
