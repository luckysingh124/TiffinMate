import './globals.css';
import StoreProvider from '../components/StoreProvider';
import { ThemeProvider } from '../context/ThemeContext';
import AppShell from '../components/AppShell';

export const metadata = {
  title: 'TiffinMate · Monthly tiffin for students',
  description: 'Home-style monthly tiffin plans for students, delivered from local kitchens to your hostel gate.',
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍱</text></svg>",
  },
};

export const viewport = { width: 'device-width', initialScale: 1 };

// Runs before first paint so a saved dark theme never flashes light.
const themeScript = `try{if(localStorage.getItem('tiffin-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <StoreProvider>
          <ThemeProvider>
            <AppShell>{children}</AppShell>
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
