import '@/styles/globals.css';

export const metadata = {
  title: 'Wall Calendar — Interactive Component',
  description: 'A beautiful, interactive wall calendar with date range selection and notes',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
