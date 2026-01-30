// Simple script to clear theme and reset to light mode
// Run this in browser console: localStorage.removeItem('theme'); location.reload();

export const resetTheme = () => {
    localStorage.removeItem('theme');
    document.documentElement.classList.remove('dark');
    console.log('Theme reset to light mode');
};

// Auto-run on import during development
if (typeof window !== 'undefined') {
    console.log('Current theme in localStorage:', localStorage.getItem('theme'));
    console.log('Dark class on html:', document.documentElement.classList.contains('dark'));
}
