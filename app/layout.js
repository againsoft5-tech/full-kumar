import './globals.css';

export const metadata = {
  title: 'Full Kumar Roy | Software Developer',
  description: 'Portfolio of Full Kumar Roy, Software Developer at Againsoft. Custom OpenCart and Python projects.',
};

// Runs before the page paints, so the light theme does not flash dark first.
const themeScript = "if (localStorage.getItem('theme') === 'light') document.documentElement.classList.add('light');";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono&family=Space+Grotesk:wght@600;700&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
