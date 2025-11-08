(() => {
  const total = 6;
  let completed = 0;

  const actionBtns = Array.from(document.querySelectorAll('.action-btn'));
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');
  const revealBtn = document.getElementById('revealBtn');
  const warning = document.getElementById('warning');
  const codesSection = document.getElementById('codesSection');

  // menu / modals
  const menuBtn = document.getElementById('menuBtn');
  const menuOverlay = document.getElementById('menuOverlay');
  const menuClose = document.getElementById('menuClose');
  const infoLink = document.getElementById('infoLink');
  const contactLink = document.getElementById('contactLink');
  const infoModal = document.getElementById('infoModal');
  const infoClose = document.getElementById('infoClose');
  const contactModal = document.getElementById('contactModal');
  const contactClose = document.getElementById('contactClose');

  // open/close Hamburger
  menuBtn && menuBtn.addEventListener('click', () => {
    menuOverlay.classList.toggle('active');
    menuOverlay.setAttribute('aria-hidden', menuOverlay.classList.contains('active') ? 'false' : 'true');
  });
  menuClose && menuClose.addEventListener('click', () => {
    menuOverlay.classList.remove('active');
    menuOverlay.setAttribute('aria-hidden','true');
  });

  // Info modal
  infoLink && infoLink.addEventListener('click', (e) => {
    e.preventDefault();
    menuOverlay.classList.remove('active');
    if(infoModal) {
      infoModal.classList.add('active');
      infoModal.setAttribute('aria-hidden','false');
    }
  });
  infoClose && infoClose.addEventListener('click', () => {
    if(infoModal) {
      infoModal.classList.remove('active');
      infoModal.setAttribute('aria-hidden','true');
    }
  });

  // Contact modal
  contactLink && contactLink.addEventListener('click', (e) => {
    e.preventDefault();
    menuOverlay.classList.remove('active');
    if(contactModal) {
      contactModal.classList.add('active');
      contactModal.setAttribute('aria-hidden','false');
    }
  });
  contactClose && contactClose.addEventListener('click', () => {
    if(contactModal) {
      contactModal.classList.remove('active');
      contactModal.setAttribute('aria-hidden','true');
    }
  });

  // mark joined when user clicks link
  actionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!btn.classList.contains('completed')) {
        btn.classList.add('completed');
        completed++;
        updateProgress();
      }
      // link opens in new tab
    });
  });

  function updateProgress(){
    const pct = Math.round((completed / total) * 100);
    progressFill.style.width = pct + '%';
    progressText.textContent = `${completed} / ${total}`;
    if(completed >= total){
      revealBtn.disabled = false;
      revealBtn.classList.add('enabled');
      revealBtn.setAttribute('aria-disabled','false');
      warning.textContent = '✅ Tous les canaux sont marqués : vous pouvez afficher les numéros et codes.';
    } else {
      revealBtn.disabled = true;
      revealBtn.classList.remove('enabled');
      revealBtn.setAttribute('aria-disabled','true');
      warning.textContent = '⚠️ Rejoignez tous les canaux pour accéder aux codes.';
    }
  }

  // reveal codes
  revealBtn && revealBtn.addEventListener('click', () => {
    if (completed < total) {
      warning.classList.add('show');
      return;
    }
    codesSection.hidden = false;
    codesSection.setAttribute('aria-hidden','false');
    codesSection.scrollIntoView({behavior:'smooth',block:'start'});
  });

  // legacy helpers (exposed for compatibility)
  window.closeInfo = function(){ if(infoModal) { infoModal.classList.remove('active'); infoModal.setAttribute('aria-hidden','true'); } };
  window.toggleMenu = function(){ if(menuOverlay) menuOverlay.classList.toggle('active'); };
  window.showInfo = function(){ if(infoModal) { infoModal.classList.add('active'); infoModal.setAttribute('aria-hidden','false'); } };
})();
