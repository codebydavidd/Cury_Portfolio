const WHATSAPP_NUMBER = '5511981630388';

const data = {
  empreendimentos: [
    {
      nome: 'Novo Mundo Carrão II',
      local: 'São Paulo · Zona Leste',
      status: 'Lançamento',
      descricao: 'Apartamentos à venda de 1 e 2 dorms. com opção suíte, terraço e lazer completo.',
      features: ['1 e 2 dorms', 'Lazer completo', 'Próximo ao metrô'],
      imagem: 'imagens/cury_novomundo_2.jpeg'
    },
    {
      nome: 'Alto Granja Julieta',
      local: 'São Paulo · Zona Sul',
      status: 'Lançamento',
      descricao: 'Apartamentos à venda de 2 dorms. com opção de varanda, suíte, vaga e lazer completo com rooftop.',
      features: ['Espaço Goumert', 'Redário', 'Fácil acesso'],
      imagem: 'imagens/cury_alto_granja_julieta.jpeg'
    },
    {
      nome: 'Bosque da Barra',
      local: 'São Paulo · Barra Funda',
      status: 'Lançamento',
      descricao: 'Apartamentos à venda de 2 dorms com opção de suíte, terraço, vaga e lazer completo com rooftop.',
      features: ['Piscinas', 'Infra completa', 'Espaço Yoga'],
      imagem: 'imagens/cury_bosque_da_barra.jpeg'
    },
    {
      nome: 'Caminhos da Liberdade',
      local: 'São Paulo · Liberdade',
      status: 'Lançamento',
      descricao: 'Apartamentos à venda de 2 dorms com opção de suíte, terraço, vaga e lazer completo com rooftop.',
      features: ['Piscinas', 'Redário', 'Espaço Yoga'],
      imagem: 'imagens/cury_caminhos_da_liberdade.webp'
    },
    {
      nome: 'Cidade Parque Guarapiranga',
      local: 'São Paulo · Socorro',
      status: 'Lançamento',
      descricao: 'Apartamentos à venda de 1 e 2 dorms com opção de suíte, terraço, vaga e lazer completo.',
      features: ['Churrasqueira', 'Beach Tennis', 'Ótima localização'],
      imagem: 'imagens/cury_guarapiranga.jpeg'
    },
    {
      nome: 'Barra Funda 900',
      local: 'São Paulo · Barra Funda',
      status: 'Lançamento',
      descricao: 'Apartamentos à venda de 2 dorms. com opção terraço e lazer completo. ',
      features: ['Sala de Massagem', 'Pet Place', 'Playground'],
      imagem: 'imagens/cury_barra900.jpeg'
    }
  ],
  diferenciais: [
    {
      titulo: 'Atendimento de ponta a ponta',
      descricao: 'Te acompanho da escolha do empreendimento até a entrega das chaves, sem você ficar perdido em nenhum passo.',
      icon: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'
    },
    {
      titulo: 'Simulação de financiamento',
      descricao: 'Te ajudo a simular as melhores condições de financiamento, usando subsídio e MCMV quando for o seu caso.',
      icon: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>'
    },
    {
      titulo: 'Conhecimento profundo da Cury',
      descricao: 'Como corretor oficial, conheço cada empreendimento por dentro e encontro o que melhor encaixa no seu perfil.',
      icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'
    },
    {
      titulo: 'Transparência total',
      descricao: 'Sem letras miúdas e sem promessas vazias. Você entende cada etapa, cada custo e cada benefício antes de decidir.',
      icon: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'
    },
    {
      titulo: 'Atendimento próximo e humano',
      descricao: 'Resposta rápida no WhatsApp, visitas guiadas e conversas reais sobre o que faz sentido para você e sua família.',
      icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'
    },
    {
      titulo: 'Pós-venda que não some',
      descricao: 'Mesmo depois da assinatura, continuo te ajudando com prazos, documentação e pós-obra. Você nunca fica sozinho.',
      icon: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>'
    }
  ],
  depoimentos: [
    {
      texto: 'O Surfista foi o único corretor que de verdade entendeu o que eu precisava. Me explicou cada passo do financiamento e me senti seguro o tempo todo.',
      nome: 'Mariana Alves',
      role: 'Comprou no Cury Vila Carmela'
    },
    {
      texto: 'Atendimento impecável. Respondeu no WhatsApp a qualquer hora, agendou as visitas e ainda me ajudou com a documentação. Recomendo de olhos fechados.',
      nome: 'Rafael Souza',
      role: 'Comprou no Cury Vila Bianca'
    },
    {
      texto: 'Eu estava perdida com tantas opções e o Surfista deu um norte em tudo. Simulação, escolha do empreendimento, pós-venda... super dedicado.',
      nome: 'Patrícia Lima',
      role: 'Comprou no Cury Vila Nova'
    }
  ]
};

// Preloader
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const progressFill = document.getElementById('progressFill');
  const progressPercent = document.getElementById('progressPercent');
  const preloaderText = document.getElementById('preloaderText');
  if (!preloader) return;

  const texts = [
    'PREPARANDO SUA JORNADA...',
    'CARREGANDO EMPREENDIMENTOS...',
    'ABRINDO AS PORTAS DA CASA PRÓPRIA...',
    'QUASE LÁ...'
  ];
  let textIndex = 0;
  let progress = 0;

  const textInterval = setInterval(() => {
    if (textIndex < texts.length) {
      preloaderText.textContent = texts[textIndex];
      textIndex++;
    }
  }, 500);

  const progressInterval = setInterval(() => {
    if (progress < 100) {
      progress += Math.random() * 18;
      if (progress > 100) progress = 100;
      progressFill.style.width = progress + '%';
      progressPercent.textContent = Math.floor(progress) + '%';
    } else {
      clearInterval(progressInterval);
      clearInterval(textInterval);
      setTimeout(() => {
        preloader.classList.add('hidden');
        setTimeout(() => { preloader.style.display = 'none'; }, 600);
      }, 400);
    }
  }, 280);
}

// Nav scroll + mobile toggle
function initNav() {
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

// Render empreendimentos
function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = data.empreendimentos.map(emp => `
    <article class="project-card animate-on-scroll" data-nome="${emp.nome}">
      <div class="project-image">
        <img src="${emp.imagem}" alt="${emp.nome}" loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="project-image-fallback" style="display:none;">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <span style="font-size:0.85rem;letter-spacing:0.1em;text-transform:uppercase;">Cury Construtora</span>
        </div>
        <span class="project-tag-status">${emp.status}</span>
      </div>
      <div class="project-content">
        <div class="project-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          ${emp.local}
        </div>
        <h3 class="project-title">${emp.nome}</h3>
        <p class="project-desc">${emp.descricao}</p>
        <div class="project-features">
          ${emp.features.map(f => `<span class="project-feature">${f}</span>`).join('')}
        </div>
        <div class="project-cta">
          <span class="project-cta-text">Quero saber mais</span>
          <span class="project-cta-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </span>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const nome = card.dataset.nome;
      const msg = `Olá David! Tenho interesse no empreendimento ${nome}.`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    });
  });
}

// Render diferenciais
function renderDifferentials() {
  const grid = document.getElementById('differentialsGrid');
  if (!grid) return;

  grid.innerHTML = data.diferenciais.map(d => `
    <div class="differential-card animate-on-scroll">
      <div class="differential-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${d.icon}</svg>
      </div>
      <h3 class="differential-title">${d.titulo}</h3>
      <p class="differential-desc">${d.descricao}</p>
    </div>
  `).join('');
}

// Render depoimentos
function renderTestimonials() {
  const grid = document.getElementById('testimonialsGrid');
  if (!grid) return;

  grid.innerHTML = data.depoimentos.map(t => {
    const initials = t.nome.split(' ').map(n => n[0]).slice(0, 2).join('');
    return `
      <div class="testimonial-card animate-on-scroll">
        <div class="testimonial-quote">"</div>
        <p class="testimonial-text">${t.texto}</p>
        <div class="testimonial-author">
          <div class="testimonial-avatar">${initials}</div>
          <div>
            <div class="testimonial-name">${t.nome}</div>
            <div class="testimonial-role">${t.role}</div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Scroll animations
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}


// Init
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNav();
  renderProjects();
  renderDifferentials();
  renderTestimonials();
  initScrollAnimations();
});
