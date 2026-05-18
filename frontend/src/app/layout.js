import './globals.css';

export const metadata = {
  title: 'Cutivo — Salon Booking',
  description: 'Discover salons, book seats, and manage appointments.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
