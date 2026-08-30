// ===== SHARDA UNIVERSITY TECH STACK INTERACTION SCRIPT =====

function initTechStack() {
  handleHashNavigation();
  window.addEventListener('hashchange', handleHashNavigation);
  initCodeCopyButtons();
}

// URL Hash routing & tab activation
function handleHashNavigation() {
  const hash = window.location.hash || '#frontend';
  const targetId = hash.replace('#', '');
  
  // Highlight active tab
  document.querySelectorAll('.stack-tab').forEach(tab => {
    const tabHref = tab.getAttribute('href');
    tab.classList.toggle('active', tabHref === hash);
  });

  // Scroll target into view smoothly if present
  const targetSection = document.getElementById(targetId);
  if (targetSection) {
    targetSection.scrollIntoView({ behavior: 'smooth' });
  }
}

// Code Copy Buttons
function initCodeCopyButtons() {
  document.querySelectorAll('.code-box-copy').forEach(btn => {
    btn.addEventListener('click', function() {
      const codeBox = this.closest('.code-box');
      const pre = codeBox.querySelector('pre');
      if (pre) {
        navigator.clipboard.writeText(pre.innerText).then(() => {
          const original = this.textContent;
          this.textContent = 'Copied!';
          this.style.borderColor = '#10b981';
          this.style.color = '#10b981';
          setTimeout(() => {
            this.textContent = original;
            this.style.borderColor = '';
            this.style.color = '';
          }, 2000);
        });
      }
    });
  });
}

// Interactive Simulators for each layer
function testFastApiEndpoint() {
  const out = document.getElementById('fastapiOutput');
  if (!out) return;
  out.innerHTML = '<i class="fas fa-spinner fa-spin" style="margin-right:8px"></i> Sending async POST request to <code>/api/v1/sessions/broadcast</code>...';
  setTimeout(() => {
    out.innerHTML = `<span style="color:#10b981">HTTP 200 OK &bull; Response Time: 18ms</span><br/>{"status": "broadcast_dispatched", "active_students": 74, "sandbox_token": "sbx_jwt_99f2b", "ttl": 3600}`;
  }, 600);
}

function testRedisPubSub() {
  const out = document.getElementById('redisOutput');
  if (!out) return;
  out.innerHTML = '<i class="fas fa-spinner fa-spin" style="margin-right:8px"></i> Publishing telemetry event to channel <code>session:day6:live</code>...';
  setTimeout(() => {
    out.innerHTML = `<span style="color:#06b6d4">Socket.IO Broadcast Complete &bull; 0.42ms latency</span><br/>[Redis PubSub] -> 74 connected student sockets received block 03 demo notebook state.`;
  }, 450);
}

function testDockerSandbox() {
  const out = document.getElementById('sandboxOutput');
  if (!out) return;
  out.innerHTML = '<i class="fas fa-spinner fa-spin" style="margin-right:8px"></i> Spawning isolated ephemeral container with 512MB RAM & 0.5 CPU cap...';
  setTimeout(() => {
    out.innerHTML = `<span style="color:#10b981">Execution Verified (Isolated PID: 40921) &bull; Time: 84ms</span><br/>Container Status: SUCCESS | Memory: 42.1MB/512MB | Exit Code: 0 | Vulnerability Scan: Clean`;
  }, 750);
}

function testVectorSearch() {
  const out = document.getElementById('vectorOutput');
  if (!out) return;
  out.innerHTML = '<i class="fas fa-spinner fa-spin" style="margin-right:8px"></i> Generating 1536-dim embedding query in pgvector...';
  setTimeout(() => {
    out.innerHTML = `<span style="color:#f59e0b">HNSW Vector Search &bull; Top 3 Chunks Retrieved (Cosine dist: 0.892)</span><br/>1. "Day 10 RAG Architecture Doc" (Score: 0.941)<br/>2. "Vector Database Comparison Notebook" (Score: 0.884)`;
  }, 650);
}

function testRagGeneration() {
  const out = document.getElementById('ragOutput');
  if (!out) return;
  out.innerHTML = '<i class="fas fa-spinner fa-spin" style="margin-right:8px"></i> Querying Claude 3.5 Sonnet with grounded pgvector context...';
  setTimeout(() => {
    out.innerHTML = `<span style="color:#ec4899">LLM Grounded Response Streamed &bull; 48 tokens/sec</span><br/>"RAG combines parametric knowledge with dense vector retrieval, eliminating hallucinations across enterprise document search."`;
  }, 800);
}

document.addEventListener('DOMContentLoaded', initTechStack);
