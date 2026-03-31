// carol-chat.js
// Script de chat simples para "Carol"

document.addEventListener('DOMContentLoaded', function() {
  // Adiciona o CSS do chat Carol se não estiver presente
  if (!document.getElementById('carol-chat-css')) {
    const link = document.createElement('link');
    link.id = 'carol-chat-css';
    link.rel = 'stylesheet';
    link.href = '/static/css/carol-chat.css';
    document.head.appendChild(link);
  }

  // Botão flutuante (FAB)
  const fab = document.createElement('div');
  fab.id = 'carol-chat-fab';
  fab.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#be8dbe"/><path d="M17 8.5a5 5 0 1 0-10 0c0 2.5 2.5 4.5 5 7.5 2.5-3 5-5 5-7.5zm-7.5 0a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0z" fill="#fff"/></svg>';
  document.body.appendChild(fab);

  // Caixa do chat (inicialmente oculta)
  let chatBox = null;

  function openChat() {
    if (chatBox) return;
    chatBox = document.createElement('div');
    chatBox.id = 'carol-chat-box';

    // Header
    const header = document.createElement('div');
    header.id = 'carol-chat-header';
    header.innerHTML = '<span>Carol (Assistente)</span>';
    const closeBtn = document.createElement('button');
    closeBtn.id = 'carol-chat-close';
    closeBtn.innerHTML = '&times;';
    closeBtn.onclick = closeChat;
    header.appendChild(closeBtn);
    chatBox.appendChild(header);

    // Mensagens
    const messages = document.createElement('div');
    messages.id = 'carol-messages';
    chatBox.appendChild(messages);

    // Input
    const inputBox = document.createElement('input');
    inputBox.id = 'carol-chat-input';
    inputBox.type = 'text';
    inputBox.placeholder = 'Digite sua mensagem...';
    chatBox.appendChild(inputBox);

    // Overlay para minimizar ao clicar fora
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = 0;
    overlay.style.left = 0;
    overlay.style.width = '100vw';
    overlay.style.height = '100vh';
    overlay.style.zIndex = 10000;
    overlay.style.background = 'transparent';
    overlay.onclick = () => {
      closeChat();
      overlay.remove();
    };
    document.body.appendChild(overlay);
    document.body.appendChild(chatBox);
    inputBox.focus();

    // Estado do chat
    let state = {
      step: 0,
      name: null,
      people: null,
      date: null,
      flavor: null,
      theme: null,
      askedName: false,
      askedPeople: false,
      askedDate: false,
      askedFlavor: false,
      askedTheme: false,
      askedUrgency: false,
      askedPrice: false,
      finished: false
    };

    function addMessage(text, fromCarol = false) {
      const msg = document.createElement('div');
      msg.className = 'carol-msg ' + (fromCarol ? 'bot' : 'user');
      msg.textContent = text;
      messages.appendChild(msg);
      messages.scrollTop = messages.scrollHeight;
    }

    // Primeira mensagem automática
    setTimeout(() => {
      addMessage('Olá! Eu sou a Carol, assistente virtual da Dapaz Confeitaria. 🍰✨ Qual seu nome?', true);
      state.askedName = true;
    }, 600);

    function perguntarPessoas() {
      addMessage('Quantas pessoas vão participar da sua festa? 🎉', true);
      state.askedPeople = true;
    }
    function perguntarData() {
      addMessage('Para qual data você está planejando a festa? 📅', true);
      state.askedDate = true;
    }
    function perguntarSabor() {
      addMessage('Já tem um sabor preferido ou gostaria de conhecer nossos campeões de vendas? 🍰 Ninho com Morango e Brigadeiro Gourmet são os favoritos! 🧁', true);
      state.askedFlavor = true;
    }
    function perguntarTema() {
      addMessage('Tem algum tema especial para o bolo ou decoração? Se sim, me conta! 🎂✨', true);
      state.askedTheme = true;
    }
    function informarUrgencia() {
      addMessage('Ah, e só um detalhe: para personalizados (Silhouette), nossa agenda precisa de pelo menos 5 dias de antecedência para garantir a perfeição! ✨', true);
      state.askedUrgency = true;
    }
    function filtroPreco() {
      addMessage('Nossos bolos artesanais começam em R$ 80/kg. Vou te passar para a nossa mestre confeiteira para ela finalizar o orçamento exato do seu tema personalizado! 🎂', true);
      state.askedPrice = true;
    }
    function finalizarComWhatsapp() {
      if (state.finished) return;
      state.finished = true;
      let texto = `Olá! Gostaria de um orçamento para minha festa:\n`;
      if (state.name) texto += `Nome: ${state.name}\n`;
      if (state.people) texto += `Pessoas: ${state.people}\n`;
      if (state.date) texto += `Data: ${state.date}\n`;
      if (state.flavor) texto += `Sabor: ${state.flavor}\n`;
      if (state.theme) texto += `Tema: ${state.theme}\n`;
      texto += `Enviado pela Carol, assistente virtual do site.`;
      const url = `https://wa.me/5511951799052?text=${encodeURIComponent(texto)}`;
      const btn = document.createElement('a');
      btn.href = url;
      btn.target = '_blank';
      btn.className = 'btn-veja-mais';
      btn.style.margin = '18px auto';
      btn.textContent = 'Finalizar no WhatsApp';
      messages.appendChild(btn);
      messages.scrollTop = messages.scrollHeight;
    }

    inputBox.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && inputBox.value.trim() !== '' && !state.finished) {
        const userMsg = inputBox.value.trim();
        addMessage(userMsg, false);
        const msg = userMsg.toLowerCase();

        // Nome
        if (state.askedName && !state.name) {
          state.name = userMsg;
          setTimeout(() => perguntarPessoas(), 800);
          state.askedName = false;
          inputBox.value = '';
          return;
        }
        // Pessoas
        if (state.askedPeople && !state.people && msg.match(/\d+/)) {
          state.people = msg.match(/\d+/)[0];
          setTimeout(() => perguntarData(), 800);
          state.askedPeople = false;
          inputBox.value = '';
          return;
        }
        // Data
        if (state.askedDate && !state.date) {
          state.date = userMsg;
          setTimeout(() => perguntarSabor(), 800);
          state.askedDate = false;
          inputBox.value = '';
          return;
        }
        // Sabor
        if (state.askedFlavor && !state.flavor) {
          state.flavor = userMsg;
          setTimeout(() => perguntarTema(), 800);
          state.askedFlavor = false;
          inputBox.value = '';
          return;
        }
        // Tema
        if (state.askedTheme && !state.theme) {
          state.theme = userMsg;
          setTimeout(() => {
            informarUrgencia();
            setTimeout(() => filtroPreco(), 1200);
            setTimeout(() => finalizarComWhatsapp(), 2200);
          }, 800);
          state.askedTheme = false;
          inputBox.value = '';
          return;
        }

        // Se pedir preço a qualquer momento
        if (msg.includes('preço') || msg.includes('valor') || msg.includes('quanto')) {
          filtroPreco();
          inputBox.value = '';
          return;
        }

        // Resposta padrão
        addMessage('Me conta mais! Estou aqui para ajudar a deixar sua festa deliciosa e especial. ✨', true);
        inputBox.value = '';
      }
    });
  }

  function closeChat() {
    if (chatBox) {
      chatBox.remove();
      chatBox = null;
    }
  }

  fab.addEventListener('click', openChat);
});
