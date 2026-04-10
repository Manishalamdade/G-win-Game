/* ═══════════════════════════════════════════════════════════════
   script.js  –  Metro Lottery UI  (Fully Responsive)
═══════════════════════════════════════════════════════════════ */

/* ── Live Clock ─────────────────────────────────────────────── */
function updateTime() {
  const el = document.getElementById('server-time');
  if (!el) return;
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  const time = now.toLocaleTimeString('en-US', { hour12: true });
  el.textContent = `${dd}-${mm}-${yyyy} ${time}`;
}

/* ── Grid Builder ───────────────────────────────────────────── */
function generateGrid(containerId, rows, headerNums, numList) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const header = document.createElement('div');
  header.className = 'grid-header';
  headerNums.forEach(num => {
    const cell = document.createElement('div');
    cell.className = 'header-cell';
    cell.innerHTML = `<span>${num}</span><span class="small-num">1</span>`;
    header.appendChild(cell);
  });
  container.appendChild(header);
  container.appendChild(buildDivider(true));

  const column = document.createElement('div');
  column.className = 'grid-column';

  const total = rows * 5;
  const triples = [777, 444, 111, 888, 555];

  for (let i = 0; i < total; i++) {
    if (i === 60) {
      const wrap = document.createElement('div');
      wrap.className = 'full-width-divider';
      wrap.appendChild(buildDivider(true));
      column.appendChild(wrap);
    }
    if (i === total - 5) {
      const wrap = document.createElement('div');
      wrap.className = 'full-width-divider';
      wrap.appendChild(buildDivider(false));
      column.appendChild(wrap);
    }

    const item = document.createElement('div');
    item.className = 'grid-item';
    item.textContent = numList[i];
    item.addEventListener('click', () => item.classList.toggle('selected'));
    column.appendChild(item);
  }

  container.appendChild(column);
}

/* ── Divider factory ─────────────────────────────────────────── */
function buildDivider(withPointers) {
  const div = document.createElement('div');
  div.className = 'divider-line';
  if (withPointers) {
    for (let i = 0; i < 5; i++) {
      const p = document.createElement('div');
      p.className = 'pointer-tri';
      div.appendChild(p);
    }
  }
  return div;
}

/* ── Vertical Pointer Bar ────────────────────────────────────── */
function generateVerticalPointers(containerId, count = 26) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'ptr';
    el.appendChild(p);
  }
}

/* ── Chip Selection ──────────────────────────────────────────── */
function initChips() {
  const chips = document.querySelectorAll('.chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
    });
  });
}

/* ── Action Buttons ──────────────────────────────────────────── */
function initActionButtons() {
  document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const label = btn.title.toUpperCase();
      if (label === 'CLEAR') {
        document.querySelectorAll('.grid-item.selected').forEach(el => {
          el.classList.remove('selected');
        });
        const bc = document.querySelector('.barcode-input');
        if (bc) bc.value = '';
      } else {
        console.log(`[${label}] clicked`);
      }
    });
  });
}

/* ── Sidebar Button Highlight ────────────────────────────────── */
function initSidebar() {
  document.querySelectorAll('.sidebar-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sidebar-btn').forEach(b => b.style.outline = '');
      btn.style.outline = `2px solid #f0b344`;
    });
  });
}

/* ── F12 → focus barcode input ───────────────────────────────── */
function initBarcode() {
  document.addEventListener('keydown', e => {
    if (e.key === 'F12') {
      e.preventDefault();
      document.querySelector('.barcode-input')?.focus();
    }
  });
}

/* ── Mobile Grid Toggle ──────────────────────────────────────── */
function initMobileGridToggle() {
  const leftBtn = document.getElementById('toggle-left-grid');
  const rightBtn = document.getElementById('toggle-right-grid');
  const leftWrap = document.getElementById('left-grid-wrapper');
  const rightWrap = document.getElementById('right-grid-wrapper');

  if (!leftBtn || !rightBtn) return;

  leftBtn.addEventListener('click', () => {
    const isOpen = leftWrap.classList.toggle('open');
    leftBtn.classList.toggle('active', isOpen);
    leftBtn.textContent = isOpen ? '▲ Hide Left Grid' : '▼ Left Grid (100–229)';
    // Close right if opening left
    if (isOpen && rightWrap.classList.contains('open')) {
      rightWrap.classList.remove('open');
      rightBtn.classList.remove('active');
      rightBtn.textContent = '▼ Right Grid (400–529)';
    }
  });

  rightBtn.addEventListener('click', () => {
    const isOpen = rightWrap.classList.toggle('open');
    rightBtn.classList.toggle('active', isOpen);
    rightBtn.textContent = isOpen ? '▲ Hide Right Grid' : '▼ Right Grid (400–529)';
    if (isOpen && leftWrap.classList.contains('open')) {
      leftWrap.classList.remove('open');
      leftBtn.classList.remove('active');
      leftBtn.textContent = '▼ Left Grid (100–229)';
    }
  });
}

/* ── Responsive Layout Manager ───────────────────────────────── */
function initResponsiveLayout() {
  const isMobile = () => window.innerWidth <= 767;

  function applyLayout() {
    const mainLayout = document.querySelector('.main-layout');
    if (!mainLayout) return;

    if (isMobile()) {
      // Ensure the wrappers exist and are structured for mobile
      const leftGrid = document.getElementById('left-grid');
      const rightGrid = document.getElementById('right-grid');

      if (leftGrid && !leftGrid.closest('.left-grid-wrapper')) {
        const wrap = document.createElement('div');
        wrap.className = 'panel grid-panel left-grid-wrapper';
        wrap.id = 'left-grid-wrapper';
        leftGrid.parentNode.insertBefore(wrap, leftGrid);
        wrap.appendChild(leftGrid);
      }
      if (rightGrid && !rightGrid.closest('.right-grid-wrapper')) {
        const wrap = document.createElement('div');
        wrap.className = 'panel grid-panel right-grid-wrapper';
        wrap.id = 'right-grid-wrapper';
        rightGrid.parentNode.insertBefore(wrap, rightGrid);
        wrap.appendChild(rightGrid);
      }
    }
  }

  applyLayout();
  window.addEventListener('resize', applyLayout);
}

/* ── Bootstrap ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  updateTime();
  setInterval(updateTime, 1000);

  const leftData = [
    128, 129, 120, 130, 140, 137, 138, 139, 149, 159, 146, 147, 148, 158, 168, 236, 156, 157, 167, 230,
    245, 237, 238, 239, 249, 290, 246, 247, 248, 258, 380, 345, 256, 257, 267, 470, 390, 346, 347, 348,
    489, 480, 490, 356, 357, 560, 570, 580, 590, 456, 579, 589, 670, 680, 690, 678, 679, 689, 789, 780,
    100, 110, 166, 112, 113, 119, 200, 229, 220, 122, 155, 228, 300, 266, 177, 227, 255, 337, 338, 339,
    335, 336, 355, 400, 366, 344, 499, 445, 446, 447, 399, 660, 599, 455, 500, 588, 688, 779, 699, 799,
    669, 778, 788, 770, 889, 777, 444, 111, 888, 555
  ];
  const rightData = [
    123, 124, 125, 126, 127, 150, 160, 134, 135, 136, 169, 179, 170, 180, 145, 178, 250, 189, 234, 190,
    240, 269, 260, 270, 235, 259, 278, 279, 289, 280, 268, 340, 350, 360, 370, 349, 359, 369, 379, 389,
    358, 368, 378, 450, 460, 367, 458, 459, 469, 479, 457, 467, 468, 478, 569, 790, 890, 567, 568, 578,
    114, 115, 116, 117, 118, 277, 133, 224, 144, 226, 330, 188, 233, 199, 244, 448, 223, 288, 225, 299,
    466, 377, 440, 388, 334, 556, 449, 477, 559, 488, 600, 557, 558, 577, 550, 880, 566, 800, 667, 668,
    899, 700, 990, 900, 677, 222, 999, 666, 333, "000"
  ];

  generateGrid('left-grid', 22, [1, 2, 3, 4, 5], leftData);
  generateGrid('right-grid', 22, [6, 7, 8, 9, 0], rightData);
  generateVerticalPointers('right-pointers');

  initChips();
  initActionButtons();
  initSidebar();
  initBarcode();
  initMobileGridToggle();
  initResponsiveLayout();
});