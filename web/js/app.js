// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  // Merge all screen builders
  Object.assign(mainScreens, flowScreens);
  // Start on login
  renderScreen('login');
});
