/* Instalación opcional: no registra service workers ni almacena datos privados. */
(() => {
  const button = document.getElementById('install-app-button');
  const instructions = document.getElementById('install-instructions');
  const feedback = document.getElementById('install-feedback');
  const area = document.getElementById('install-area');
  if (!button || !instructions || !feedback || !area) return;

  let installPrompt = null;
  const isInstalled = () => (typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator?.standalone === true;

  const hideWhenInstalled = () => {
    if (isInstalled()) {
      area.hidden = true;
      installPrompt = null;
    }
  };

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    if (!isInstalled()) {
      feedback.textContent = '';
    }
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    feedback.textContent = 'La aplicación se instaló correctamente.';
    area.hidden = true;
  });

  button.addEventListener('click', async () => {
    if (isInstalled()) {
      hideWhenInstalled();
      return;
    }
    if (!installPrompt) {
      const visible = instructions.hidden;
      instructions.hidden = !visible;
      button.setAttribute('aria-expanded', String(visible));
      feedback.textContent = visible ? 'Seguí las instrucciones de tu navegador para instalar el acceso.' : '';
      return;
    }
    const prompt = installPrompt;
    installPrompt = null;
    try {
      await prompt.prompt();
      if (prompt.userChoice) {
        const result = await prompt.userChoice;
        if (result?.outcome === 'dismissed') {
          feedback.textContent = 'Instalación cancelada. Podés intentarlo desde el menú del navegador.';
        }
      }
    } catch (_) {
      instructions.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      feedback.textContent = 'No se pudo abrir la instalación automática. Seguí las instrucciones.';
    }
  });

  hideWhenInstalled();
})();
