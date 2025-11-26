// Toggle da sidebar em telas pequenas
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar = document.getElementById('sidebar');

let backdrop;

function ensureBackdrop() {
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'sidebar-backdrop';
    document.body.appendChild(backdrop);
  }
}

function openSidebar() {
  ensureBackdrop();
  sidebar.classList.add('open');
  backdrop.classList.add('show');
}

function closeSidebar() {
  if (sidebar) sidebar.classList.remove('open');
  if (backdrop) backdrop.classList.remove('show');
}

sidebarToggle?.addEventListener('click', () => {
  const isOpen = sidebar.classList.contains('open');
  if (isOpen) closeSidebar(); else openSidebar();
});

document.addEventListener('click', (e) => {
  if (backdrop && e.target === backdrop) {
    closeSidebar();
  }
});

// Expansão de submenus na sidebar
document.querySelectorAll('.nav-item.has-children .nav-expand').forEach(btn => {
  btn.addEventListener('click', () => {
    const sub = btn.parentElement.querySelector('.sub-list');
    const isOpen = sub.style.display === 'grid';
    sub.style.display = isOpen ? 'none' : 'grid';
    // alterna ícone chevron (opcional)
    const chevron = btn.querySelector('.chevron svg path');
    if (chevron) {
      chevron.setAttribute('d', isOpen ? 'M8 10l4 4 4-4' : 'M8 14l4-4 4 4');
    }
  });
});

// Ações dos cards de pendências (placeholders)
document.querySelectorAll('.todo-item').forEach(item => {
  item.addEventListener('click', () => {
    alert('Abrir detalhe da pendência (exemplo).');
  });
});

// Botão de Office 365 (placeholder)
document.querySelectorAll('.card .btn').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Ação de navegação para recurso (exemplo).');
  });
});

// Logout (placeholder)
document.getElementById('logoutBtn')?.addEventListener('click', () => {
  const ok = confirm('Deseja sair do portal?');
  if (ok) {
    // Redirecionamento de exemplo
    window.location.href = '#logout';
  }
});
