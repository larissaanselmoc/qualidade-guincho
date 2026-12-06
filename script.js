// ============================================================================
// QUALIDADE GUINCHO — Interatividade e Despacho Rápido via WhatsApp
// ============================================================================

const WHATSAPP_NUMBER = '5511996310914';

const COVERAGE_DATA = {
  capital: {
    badge: 'ATENDIMENTO URBANO ÁGIL',
    title: 'São Paulo Capital e Região Metropolitana',
    desc: 'Deslocamento rápido pelas principais avenidas, marginais e bairros da capital, com conhecimento de rotas alternativas para chegar até você mesmo nos horários de pico.',
    tags: [
      'Zona Sul & Paulista',
      'Zona Oeste & Pinheiros',
      'Zona Leste & Tatuapé',
      'Zona Norte & Santana',
      'Centro & ABC Paulista',
      'Marginais Tietê e Pinheiros'
    ],
    selectValue: 'SP Capital',
    btnText: 'Solicitar para SP Capital'
  },
  litoral: {
    badge: 'BAIXADA SANTISTA & LITORAL',
    title: 'Litoral Paulista e Sistema Anchieta-Imigrantes',
    desc: 'Socorro especializado na descida ou subida da serra, orla e rodovias litorâneas, com transporte seguro de volta para a capital ou oficina local.',
    tags: [
      'Santos & São Vicente',
      'Guarujá & Bertioga',
      'Praia Grande',
      'Mongaguá & Itanhaém',
      'Rod. Anchieta & Imigrantes',
      'Litoral Norte'
    ],
    selectValue: 'Litoral de SP',
    btnText: 'Solicitar para o Litoral'
  },
  interior: {
    badge: 'RODOVIAS & INTERIOR DE SP',
    title: 'Interior Paulista e Principais Rodovias',
    desc: 'Atendimento em rodovias estaduais e federais com remoção de curta ou longa distância, levando seu veículo com segurança até sua cidade ou oficina de confiança.',
    tags: [
      'Campinas & Jundiaí',
      'Sorocaba & Itu',
      'São José dos Campos',
      'Bandeirantes & Anhanguera',
      'Castelo Branco & Raposo',
      'Via Dutra & Fernão Dias'
    ],
    selectValue: 'Interior de SP',
    btnText: 'Solicitar para o Interior'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Ano atual no rodapé
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Menu mobile
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  // Seletor de tipo de veículo (chips)
  const vehicleChips = document.querySelectorAll('#vehicleChips .chip');
  const vehicleTypeInput = document.getElementById('vehicleType');
  vehicleChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      vehicleChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      if (vehicleTypeInput) {
        vehicleTypeInput.value = chip.dataset.value || 'Carro de Passeio';
      }
    });
  });

  // Botão GPS para anexar coordenadas
  const geoBtn = document.getElementById('geoBtn');
  const originInput = document.getElementById('originInput');
  const geoStatus = document.getElementById('geoStatus');

  if (geoBtn && originInput && geoStatus) {
    geoBtn.addEventListener('click', () => {
      if (!navigator.geolocation) {
        geoStatus.textContent = 'Seu navegador não suporta GPS automático. Digite o endereço ou ponto de referência.';
        return;
      }

      geoStatus.textContent = 'Obtendo localização aproximada...';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude.toFixed(5);
          const lng = pos.coords.longitude.toFixed(5);
          const mapsLink = `https://maps.google.com/?q=${lat},${lng}`;
          originInput.value = `GPS (${lat}, ${lng}) - ${mapsLink}`;
          geoStatus.textContent = 'Localização GPS anexada com sucesso!';
        },
        () => {
          geoStatus.textContent = 'Não foi possível acessar o GPS. Digite seu bairro, rua ou km da rodovia.';
        },
        { timeout: 8000 }
      );
    });
  }

  // Envio do formulário direto para o WhatsApp formatado
  const dispatchForm = document.getElementById('dispatchForm');
  if (dispatchForm) {
    dispatchForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const vehicle = vehicleTypeInput?.value || 'Carro de Passeio';
      const region = document.getElementById('regionSelect')?.value || 'SP Capital';
      const situation = document.getElementById('situationSelect')?.value || 'Socorro na Estrada';
      const origin = originInput?.value.trim() || 'A informar na conversa';
      const dest = document.getElementById('destInput')?.value.trim() || 'A combinar';

      const message = [
        'Olá, *Qualidade Guincho*! Preciso de atendimento 24h:',
        '',
        `• *Veículo:* ${vehicle}`,
        `• *Região:* ${region}`,
        `• *Ocorrência:* ${situation}`,
        `• *Localização atual:* ${origin}`,
        `• *Destino:* ${dest}`,
        '',
        'Pode informar a disponibilidade e o valor?'
      ].join('\n');

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // Abas interativas de cobertura
  const covTabs = document.querySelectorAll('.cov-tab');
  const covBadge = document.querySelector('.cov-badge');
  const covTitle = document.getElementById('covTitle');
  const covDesc = document.getElementById('covDesc');
  const covTags = document.getElementById('covTags');
  const covQuickBtn = document.getElementById('covQuickBtn');
  const regionSelect = document.getElementById('regionSelect');

  let activeSelectRegion = COVERAGE_DATA.capital.selectValue;

  covTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.region;
      const data = COVERAGE_DATA[key];
      if (!data) return;

      covTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      if (covBadge) covBadge.textContent = data.badge;
      if (covTitle) covTitle.textContent = data.title;
      if (covDesc) covDesc.textContent = data.desc;
      if (covTags) {
        covTags.innerHTML = data.tags.map((tag) => `<li>${tag}</li>`).join('');
      }
      if (covQuickBtn) covQuickBtn.textContent = data.btnText;
      activeSelectRegion = data.selectValue;
    });
  });

  if (covQuickBtn) {
    covQuickBtn.addEventListener('click', () => {
      if (regionSelect) {
        regionSelect.value = activeSelectRegion;
      }
      const target = document.getElementById('chamado-rapido');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      if (originInput) {
        setTimeout(() => originInput.focus(), 450);
      }
    });
  }

  // FAQ Accordion
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const answer = btn.nextElementSibling;
      btn.setAttribute('aria-expanded', String(!expanded));
      if (answer) {
        answer.hidden = expanded;
      }
    });
  });
});
