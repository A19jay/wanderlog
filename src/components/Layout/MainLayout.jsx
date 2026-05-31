import { Header } from '../Common/Header';

export const MainLayout = ({ children, onNavigate }) => (
  <div className="min-h-screen bg-gray-50">
    <Header onNavigate={onNavigate} />
    <main className="container mx-auto px-4 py-8">{children}</main>
  </div>
);