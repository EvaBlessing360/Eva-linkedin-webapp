export const metadata = {
  title: "Eva's LinkedIn Post Generator",
  description: "Generate LinkedIn posts in Eva's brand voice — Nigerian real estate, peace of mind.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <style>{`
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { background: #0f0f0f; }
          textarea:focus { border-color: #d4af37 !important; }
          button:hover:not(:disabled) { opacity: 0.88; }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
