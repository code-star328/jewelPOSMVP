import { useAuth } from '@/context/AuthContext';
import { Header } from '@/components/layout/Header';
import { LandingPage } from '@/components/landing/LandingPage';
import { AdminDashboard } from '@/components/admin/Dashboard';
import { SalesDashboard } from '@/components/sales/Dashboard';
import { RepairDashboard } from '@/components/repair/Dashboard';

const Index = () => {
  const { currentRole } = useAuth();

  const renderDashboard = () => {
    switch (currentRole) {
      case 'admin':
        return <AdminDashboard />;
      case 'sales':
        return <SalesDashboard />;
      case 'repair':
        return <RepairDashboard />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />
      <main className={currentRole ? "container mx-auto px-4 py-8" : ""}>
        {renderDashboard()}
      </main>
    </div>
  );
};

export default Index;
