import api from './api.js';

const ui = {

    async preencherFormulario(pensamentoId) {
        const pensamento = await api.buscarPensamentoPorId(pensamentoId);
        document.getElementById('pensamento-id').value = pensamento.id;
        document.getElementById('pensamento-conteudo').value = pensamento.conteudo;
        document.getElementById('pensamento-autoria').value = pensamento.autoria;
    },

    limparFormulario() {
        document.getElementById('pensamento-form').reset();
    },

    async renderizarPensamentos() {
        const listaPensamentos = document.getElementById('lista-pensamentos');
        const mensagemVazia = document.getElementById("mensagem-vazia");
        listaPensamentos.innerHTML = '';

        try {
            const pensamentos = await api.buscandoPensamentos();
            pensamentos.forEach(ui.adicionarPensamentos);
                if (pensamentos.length === 0) {
                    mensagemVazia.style.display = "block";
                } else {
                    mensagemVazia.style.display = "none";
                    pensamentos.forEach(ui.adicionarPensamentos);
                }  
        }
        catch {
            alert('Erro ao renderizar pensamentos');
        }
    }, 
        
        adicionarPensamentos(pensamento) {
            const listaPensamentos = document.getElementById('lista-pensamentos');
            const li = document.createElement('li');
            li.setAttribute('data-id', pensamento.id);
            li.classList.add('li-pensamento');

            const iconeAspas = document.createElement('img');
            iconeAspas.src = 'assets/imagens/aspas-azuis.png';
            iconeAspas.alt = 'Aspas azuis';
            iconeAspas.classList.add('icone-aspas');

            const pensamentosConteudo = document.createElement('div');
            pensamentosConteudo.textContent = pensamento.conteudo;
            pensamentosConteudo.classList.add('pensamento-conteudo');

            const pensamentosAutoria = document.createElement('div');
            pensamentosAutoria.textContent = pensamento.autoria;
            pensamentosAutoria.classList.add('pensamento-autoria');

            const boataoEditar = document.createElement('button');
            boataoEditar.classList.add('botao-editar');
            boataoEditar.onclick = () => ui.preencherFormulario(pensamento.id);

            const iconeEditar = document.createElement('img');
            iconeEditar.src = 'assets/imagens/icone-editar.png';
            iconeEditar.alt = 'Editar';
            boataoEditar.appendChild(iconeEditar);

            const boataoExcluir = document.createElement('button');
            boataoExcluir.classList.add('boatao-excluir');
            boataoExcluir.onclick = async () => {
                try {
                    await api.excluirPensamentos(pensamento.id);
                    ui.renderizarPensamentos();
                } catch (error) {
                    alert('Erro ao excluir pensamento')
                }
            }

            const iconeExcluir = document.createElement('img');
            iconeExcluir.src = 'assets/imagens/icone-excluir.png';
            iconeExcluir.alt = 'Excluir';
            boataoExcluir.appendChild(iconeExcluir);

            const icones = document.createElement('div');
            icones.classList.add('icones');
            icones.appendChild(boataoEditar);
            icones.appendChild(boataoExcluir);

            li.appendChild(iconeAspas);
            li.appendChild(pensamentosConteudo);
            li.appendChild(pensamentosAutoria);
            li.appendChild(icones);
            listaPensamentos.appendChild(li)
        }
    
}

export default ui;