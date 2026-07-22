// Shakarganj Single Portal Script

document.addEventListener('DOMContentLoaded', () => {
  const themeBtn = document.getElementById('themeToggle');
  const html = document.documentElement;

  // Restore stored theme or default to dark
  const savedTheme = localStorage.getItem('shakarganj_theme');
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
  }

  themeBtn?.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('shakarganj_theme', newTheme);
  });
});
