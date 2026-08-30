/* Topic Detail Drawer — controller */
(function () {
  var overlay = document.createElement('div');
  overlay.className = 'tp-overlay';
  var drawer = document.createElement('div');
  drawer.className = 'tp-drawer';
  drawer.innerHTML = [
    '<div class="tp-header">',
    '  <div class="tp-header-top">',
    '    <div class="tp-icon-title">',
    '      <div class="tp-icon" id="tpIcon"></div>',
    '      <div><div class="tp-title" id="tpTitle"></div><div class="tp-subtitle" id="tpSubtitle"></div></div>',
    '    </div>',
    '    <button class="tp-close" id="tpClose" title="Close (Esc)"><i class="fas fa-times"></i></button>',
    '  </div>',
    '  <div class="tp-tabs" id="tpTabs">',
    '    <button class="tp-tab active" data-tab="definition"><i class="fas fa-book"></i> Definition</button>',
    '    <button class="tp-tab" data-tab="syntax"><i class="fas fa-code"></i> Syntax</button>',
    '    <button class="tp-tab" data-tab="example"><i class="fas fa-play-circle"></i> Live Example</button>',
    '    <button class="tp-tab" data-tab="output"><i class="fas fa-terminal"></i> Output</button>',
    '  </div>',
    '</div>',
    '<div class="tp-body" id="tpBody"></div>'
  ].join('\n');

  document.body.appendChild(overlay);
  document.body.appendChild(drawer);

  var currentTopic = null;

  function openPanel(idx) {
    currentTopic = (window.DAY1_TOPICS || [])[idx];
    if (!currentTopic) return;
    var col = currentTopic.col || '#6366f1';
    var col2 = currentTopic.col2 || '#8b5cf6';
    drawer.style.setProperty('--tp-col', col);
    drawer.style.setProperty('--tp-col2', col2);
    var icon = document.getElementById('tpIcon');
    icon.style.background = 'color-mix(in srgb,' + col + ' 18%,transparent)';
    icon.style.color = col;
    icon.innerHTML = '<i class="' + currentTopic.icon + '"></i>';
    document.getElementById('tpTitle').textContent = currentTopic.title;
    document.getElementById('tpSubtitle').textContent = currentTopic.subtitle;
    renderPanes(currentTopic);
    switchTab('definition');
    overlay.classList.add('open');
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closePanel() {
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = '';
    currentTopic = null;
  }

  function switchTab(name) {
    document.querySelectorAll('.tp-tab').forEach(function(b){ b.classList.toggle('active', b.dataset.tab === name); });
    document.querySelectorAll('.tp-pane').forEach(function(p){ p.classList.toggle('active', p.id === 'pane-' + name); });
    document.getElementById('tpBody').scrollTop = 0;
  }

  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function codeBlock(code, addCopy) {
    var id = 'cb' + Math.random().toString(36).slice(2,7);
    var copyBtn = addCopy ? '<button class="copy-btn" onclick="tpCopyCode(\''+id+'\')">Copy</button>' : '';
    return '<div class="code-block">' +
      '<div class="code-block-header">' +
        '<div class="code-block-lang"><div class="code-dots"><div class="code-dot r"></div><div class="code-dot y"></div><div class="code-dot g"></div></div><i class="fab fa-python"></i> Python</div>' +
        copyBtn +
      '</div>' +
      '<pre id="' + id + '">' + code + '</pre>' +
    '</div>';
  }

  function renderPanes(t) {
    var col = t.col || '#6366f1';
    var kpHtml = (t.keyPoints||[]).map(function(p){ return '<div class="kp-item"><i class="fas fa-check-circle"></i><span>'+p+'</span></div>'; }).join('');
    var mHtml  = (t.mistakes||[]).map(function(m){ return '<div class="mist-item"><i class="fas fa-exclamation-triangle"></i><span>'+m+'</span></div>'; }).join('');
    var synHtml = (t.syntaxRules||[]).map(function(r){
      return '<div class="syntax-rule"><h5><i class="fas fa-chevron-right"></i> '+r.title+'</h5>' + codeBlock(esc(r.body), false) + '</div>';
    }).join('');

    var defPane = '<div class="def-section"><div class="def-label"><i class="fas fa-info-circle"></i> What is it?</div><div class="def-text">'+t.definition+'</div></div>' +
      '<div class="def-section"><div class="def-label"><i class="fas fa-star"></i> Key Points</div><div class="key-points">'+kpHtml+'</div></div>' +
      '<div class="def-section"><div class="def-label" style="color:#ef4444"><i class="fas fa-exclamation-triangle"></i> Common Mistakes</div><div class="mistake-list">'+mHtml+'</div></div>';

    var exPane = codeBlock(t.example || '', true) +
      '<div class="run-section">' +
        '<button class="run-btn" id="tpRunBtn" onclick="tpRunExample()">' +
          '<span class="run-icon"><i class="fas fa-play"></i> Run Example</span>' +
          '<div class="spinner"></div>' +
        '</button>' +
        '<div class="output-block" id="tpOutputBlock">' +
          '<div class="output-header"><i class="fas fa-terminal"></i> Console Output</div>' +
          '<div class="output-body" id="tpOutputBody"></div>' +
        '</div>' +
      '</div>';

    var outPane = '<p style="font-size:13px;color:#94a3b8;margin-bottom:16px">Go to <strong>Live Example</strong> tab and click <strong>Run Example</strong> for the animated output, or view the expected output below.</p>' +
      '<div class="output-block visible"><div class="output-header"><i class="fas fa-terminal"></i> Expected Output</div><div class="output-body">'+esc(t.output||'')+'</div></div>';

    document.getElementById('tpBody').innerHTML =
      '<div class="tp-pane active" id="pane-definition">'+defPane+'</div>' +
      '<div class="tp-pane" id="pane-syntax">'+(synHtml||'<p style="color:#94a3b8;font-size:13px">See the Example tab.</p>')+'</div>' +
      '<div class="tp-pane" id="pane-example">'+exPane+'</div>' +
      '<div class="tp-pane" id="pane-output">'+outPane+'</div>';
  }

  window.tpRunExample = function() {
    if (!currentTopic) return;
    var btn   = document.getElementById('tpRunBtn');
    var block = document.getElementById('tpOutputBlock');
    var body  = document.getElementById('tpOutputBody');
    if (!btn) return;
    btn.disabled = true;
    btn.classList.add('running');
    block.classList.remove('visible');
    body.textContent = '';
    setTimeout(function() {
      btn.classList.remove('running');
      btn.disabled = false;
      block.classList.add('visible');
      typeOut(body, (currentTopic.output||'').trimStart());
    }, 900);
  };

  function typeOut(el, text) {
    el.textContent = '';
    var cursor = document.createElement('span');
    cursor.className = 'cursor-blink';
    el.appendChild(cursor);
    var i = 0;
    var speed = text.length > 300 ? 3 : 10;
    var iv = setInterval(function() {
      if (i < text.length) {
        el.insertBefore(document.createTextNode(text[i]), cursor);
        i++;
      } else {
        clearInterval(iv);
        cursor.remove();
      }
    }, speed);
  }

  window.tpCopyCode = function(id) {
    var pre = document.getElementById(id);
    if (!pre) return;
    navigator.clipboard.writeText(pre.innerText || pre.textContent).then(function() {
      var btn = pre.closest('.code-block').querySelector('.copy-btn');
      if (btn) { btn.textContent = 'Copied!'; btn.classList.add('copied'); setTimeout(function(){ btn.textContent='Copy'; btn.classList.remove('copied'); }, 2000); }
    });
  };

  function wireCoverageCards() {
    document.querySelectorAll('.cov-item').forEach(function(card, idx) {
      if (!card.querySelector('.cov-open-hint')) {
        var hint = document.createElement('div');
        hint.className = 'cov-open-hint';
        hint.innerHTML = '<i class="fas fa-arrow-right"></i> View Details';
        card.appendChild(hint);
      }
      card.setAttribute('role','button');
      card.setAttribute('tabindex','0');
      card.setAttribute('title', 'Click for detailed explanation & example');
      card.addEventListener('click', function(){ openPanel(idx); });
      card.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' ') openPanel(idx); });
    });
  }

  document.getElementById('tpClose').addEventListener('click', closePanel);
  overlay.addEventListener('click', closePanel);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closePanel(); });
  document.getElementById('tpTabs').addEventListener('click', function(e) {
    var btn = e.target.closest('.tp-tab');
    if (btn) switchTab(btn.dataset.tab);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireCoverageCards);
  } else {
    wireCoverageCards();
  }
})();
