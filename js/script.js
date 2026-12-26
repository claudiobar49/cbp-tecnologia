document.addEventListener("DOMContentLoaded", function () {

    // Atualiza automaticamente o ano do rodapé.
    const ano = document.getElementById("ano");

    if (ano) {
        ano.textContent = new Date().getFullYear();
    }

    const formulario = document.getElementById("formOrcamento");

    // Na página inicial não existe formulário.
    if (!formulario) {
        return;
    }

    const numeroWhatsApp = "5511948536917";

    const campoServico = document.getElementById("servico");
    const campoEquipamento = document.getElementById("campoEquipamento");
    const equipamento = document.getElementById("equipamento");
    const mensagemFormulario = document.getElementById("mensagemFormulario");

    const nomesServicos = {
        notebook: "Manutenção de Notebook",
        desktop: "Manutenção de Desktop",
        web: "Desenvolvimento de Página Web",
        carcaca: "Restauração de Carcaça de Notebook"
    };

    // Recupera o serviço escolhido na página principal.
    const parametros = new URLSearchParams(window.location.search);
    const servicoSelecionado = parametros.get("servico");

    if (Object.prototype.hasOwnProperty.call(nomesServicos, servicoSelecionado)) {
        campoServico.value = servicoSelecionado;
    }

    function atualizarEquipamento() {
        const desenvolvimentoWeb = campoServico.value === "web";

        campoEquipamento.hidden = desenvolvimentoWeb;
        equipamento.disabled = desenvolvimentoWeb;

        if (desenvolvimentoWeb) {
            equipamento.value = "";
        }
    }

    campoServico.addEventListener("change", atualizarEquipamento);

    atualizarEquipamento();

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        mensagemFormulario.textContent = "";

        if (!formulario.reportValidity()) {
            return;
        }

        const nome = document.getElementById("nome").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const servico = campoServico.value;
        const modelo = equipamento.value.trim();
        const descricao = document.getElementById("descricao").value.trim();
        const preferencia = document.getElementById("preferencia").value;

        if (!nome || !telefone || !descricao || !nomesServicos[servico]) {
            mensagemFormulario.textContent =
                "Preencha os campos obrigatórios.";
            return;
        }

        const telefoneNumerico = telefone.replace(/\D/g, "");

        if (telefoneNumerico.length < 10 || telefoneNumerico.length > 13) {
            mensagemFormulario.textContent =
                "Informe um telefone com DDD válido.";
            return;
        }

        const linhas = [
            "🔵 *SOLICITAÇÃO DE ORÇAMENTO*",
            "*CBP TECNOLOGIA*",
            "",
            "👤 *Cliente:* " + nome,
            "📱 *WhatsApp:* " + telefone,
            "",
            "🛠️ *Serviço:* " + nomesServicos[servico]
        ];

        if (servico !== "web") {
            linhas.push(
                "💻 *Marca e modelo:* " +
                (modelo || "Não informado")
            );
        }

        linhas.push(
            "",
            "📝 *Descrição:*",
            descricao,
            "",
            "🕒 *Melhor período para contato:* " + preferencia,
            "",
            "Olá! Gostaria de solicitar um orçamento.",
            "Aguardo seu retorno. Obrigado!"
        );

        const mensagem = linhas.join("\n");

        const linkWhatsApp =
            "https://wa.me/" +
            numeroWhatsApp +
            "?text=" +
            encodeURIComponent(mensagem);

        mensagemFormulario.textContent =
            "Abrindo o WhatsApp para enviar sua solicitação...";

        window.location.href = linkWhatsApp;
    });

});