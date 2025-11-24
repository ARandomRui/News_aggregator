<template>
  <div class="app-shell">
    <header class="top-bar">
      <p class="brand">
        <span class="dot" />
        Orbit News
      </p>
      <div class="actions">
        <button class="ghost">Sign in</button>
        <button class="primary">Get alerts</button>
      </div>
    </header>

    <main class="content">
      <router-view />
    </main>

    <footer class="footer">
      <p>© {{ new Date().getFullYear() }} Orbit News Aggregator</p>
      <p>Powered by your custom API</p>
    </footer>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--background);
}
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  z-index: 10;
}
.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin: 0;
}
.brand .dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent);
}
.actions {
  display: flex;
  gap: 0.5rem;
}
.ghost,
.primary {
  border-radius: 999px;
  padding: 0.5rem 1.4rem;
  font-weight: 600;
  border: 1px solid transparent;
  cursor: pointer;
}
.ghost {
  border-color: var(--border);
  background: transparent;
}
.primary {
  border-color: var(--accent);
  background: var(--accent);
  color: #fff;
  box-shadow: var(--shadow-sm);
}
.content {
  flex: 1;
  width: min(1200px, 100%);
  margin: 0 auto;
  padding: 2rem;
}
.footer {
  padding: 1.5rem 2rem;
  border-top: 1px solid var(--border);
  color: var(--text-secondary);
  display: flex;
  justify-content: space-between;
}

@media (max-width: 768px) {
  .top-bar,
  .content,
  .footer {
    padding: 1rem;
  }
  .top-bar {
    flex-direction: column;
    gap: 0.75rem;
  }
  .footer {
    flex-direction: column;
    gap: 0.25rem;
    text-align: center;
  }
}
</style>
