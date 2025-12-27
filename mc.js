document.addEventListener('DOMContentLoaded', () => {
    
    // === 1. NAVEGAÇÃO ENTRE PÁGINAS ===
    const links = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('section');

    // Função para mostrar apenas a seção alvo
    function showSection(targetId) {
        sections.forEach(sec => {
            sec.style.display = 'none'; // Esconde todas
            sec.classList.remove('active-section');
        });
        
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            // Se for o editor, usamos grid, senão block
            targetSection.style.display = targetId === 'editor' ? 'grid' : 'block';
            targetSection.classList.add('active-section');
        }
    }

    // Event listener nos links do menu
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1); // remove o #
            showSection(targetId);
        });
    });
    
    // Iniciar na Home
    showSection('home');

    // Botão "Começar a Editar" na Home
    const btnStart = document.querySelector('.btn-primary');
    if(btnStart) {
        btnStart.addEventListener('click', () => showSection('editor'));
    }


    // === 2. LÓGICA DO EDITOR DE VÍDEO ===
    
    const fileInput = document.getElementById('file-upload');
    const videoPlayer = document.getElementById('main-preview');
    const videoTrack = document.querySelector('.video-track');
    
    // Manipular Upload de Arquivo
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        
        if (file && file.type.startsWith('video/')) {
            // Criar URL local para o vídeo
            const fileURL = URL.createObjectURL(file);
            
            // Carregar no player
            videoPlayer.src = fileURL;
            videoPlayer.style.display = 'block';
            
            // Adicionar à Timeline visualmente (Simulação)
            addClipToTimeline(file.name, '150px'); // largura fixa para demo
            
            // Tocar automaticamente
            videoPlayer.play();
        } else {
            alert('Por favor, carregue um arquivo de vídeo válido.');
        }
    });

    // Função para desenhar o clipe na timeline
    function addClipToTimeline(name, width) {
        // Limpar trilha demo anterior
        // videoTrack.innerHTML = 'Trilha de Vídeo 1'; 
        
        const clip = document.createElement('div');
        clip.classList.add('clip-block');
        clip.style.width = width;
        clip.style.left = '0px'; // Começa no início
        clip.title = name;
        clip.innerText = name;
        clip.style.color = '#fff';
        clip.style.fontSize = '10px';
        clip.style.padding = '2px';
        clip.style.overflow = 'hidden';
        
        videoTrack.appendChild(clip);
    }

    // === 3. CONTROLES BÁSICOS ===
    
    const btnExport = document.querySelector('.btn-export');
    btnExport.addEventListener('click', () => {
        const res = document.getElementById('resolution').value;
        alert(`Iniciando renderização em ${res}...\n(Isso exigiria processamento no servidor ou WebAssembly na versão final)`);
    });

    // Botões de Ferramentas (Simulação)
    const toolButtons = document.querySelectorAll('.editor-controls button');
    toolButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.getAttribute('title') || this.innerText;
            console.log(`Ação acionada: ${action}`);
            // Aqui entraria a lógica complexa de edição
            
            if(action.includes('Cortar')) {
                alert('Ferramenta de corte selecionada. Clique na timeline para cortar.');
            }
        });
    });
});
