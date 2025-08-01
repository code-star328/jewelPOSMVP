import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { UserRole } from '@/types';
import { Crown, ShoppingCart, Wrench, ArrowRight, Gem } from 'lucide-react';
import heroImage from '@/assets/jewelry-hero.jpg';

const roleFeatures = {
  admin: {
    title: 'Administrative Control',
    description: 'Manage inventory, view comprehensive reports, oversee all operations',
    features: ['Complete system oversight', 'Advanced analytics', 'User management', 'Financial reports'],
    icon: Crown,
    color: 'from-primary to-primary/80'
  },
  sales: {
    title: 'Sales Operations',
    description: 'Process transactions, manage customers, track sales performance',
    features: ['Point of sale system', 'Customer management', 'Sales tracking', 'Inventory lookup'],
    icon: ShoppingCart,
    color: 'from-blue-500 to-blue-600'
  },
  repair: {
    title: 'Repair Services',
    description: 'Track repair tickets, manage workflow, update repair status',
    features: ['Repair ticket management', 'Status tracking', 'Cost estimation', 'Customer communication'],
    icon: Wrench,
    color: 'from-green-500 to-green-600'
  }
};

export const LandingPage = () => {
  const { setCurrentRole } = useAuth();

  const handleRoleSelect = (role: UserRole) => {
    setCurrentRole(role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Luxury Jewelry Store" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative container mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center space-x-2 mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
            <Gem className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">Professional Jewelry Store Management</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            LuxePOS
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Complete point-of-sale system designed specifically for luxury jewelry stores. 
            Manage inventory, customers, repairs, and sales with elegance and precision.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
              <span className="text-sm font-medium">✨ Inventory Management</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
              <span className="text-sm font-medium">👥 Customer Profiles</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
              <span className="text-sm font-medium">🔧 Repair Tracking</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
              <span className="text-sm font-medium">📊 Sales Analytics</span>
            </div>
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Choose Your Role</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Select your role to explore the specialized features and workflows designed for your position.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {Object.entries(roleFeatures).map(([role, config]) => {
              const Icon = config.icon;
              return (
                <Card 
                  key={role} 
                  className="relative overflow-hidden group hover:shadow-luxury transition-all duration-300 cursor-pointer"
                  onClick={() => handleRoleSelect(role as UserRole)}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${config.color} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
                  
                  <CardContent className="p-8 relative">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${config.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-3">{config.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {config.description}
                    </p>
                    
                    <ul className="space-y-2 mb-8">
                      {config.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      className="w-full group-hover:scale-105 transition-transform"
                      onClick={() => handleRoleSelect(role as UserRole)}
                    >
                      Enter as {config.title.split(' ')[0]}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose LuxePOS?</h2>
            <p className="text-xl text-muted-foreground">Built specifically for jewelry stores with unique requirements</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Gem, title: 'Jewelry-Specific', desc: 'Built for precious metals, gemstones, and luxury items' },
              { icon: ShoppingCart, title: 'Modern POS', desc: 'Intuitive point-of-sale with payment integration' },
              { icon: Crown, title: 'Customer Profiles', desc: 'Ring sizes, preferences, and purchase history' },
              { icon: Wrench, title: 'Repair Tracking', desc: 'Complete repair workflow management' }
            ].map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};