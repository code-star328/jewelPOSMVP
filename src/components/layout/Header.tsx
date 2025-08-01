import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { UserRole } from '@/types';
import { Crown, ShoppingCart, Wrench, LogOut } from 'lucide-react';

const roleConfig = {
  admin: { label: 'Admin', icon: Crown, color: 'bg-primary' },
  sales: { label: 'Sales Associate', icon: ShoppingCart, color: 'bg-blue-500' },
  repair: { label: 'Repair Technician', icon: Wrench, color: 'bg-green-500' },
};

export const Header = () => {
  const { currentRole, setCurrentRole, logout } = useAuth();

  const handleRoleSwitch = (role: UserRole) => {
    setCurrentRole(role);
  };

  return (
    <header className="border-b bg-card shadow-elegant">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center">
              <Crown className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">LuxePOS</h1>
              <p className="text-xs text-muted-foreground">Jewelry Store Management</p>
            </div>
          </div>

          {/* Role Switcher */}
          <div className="flex items-center space-x-2">
            {currentRole && (
              <Badge variant="secondary" className="px-3 py-1">
                {React.createElement(roleConfig[currentRole].icon, { className: "w-4 h-4 mr-1" })}
                {roleConfig[currentRole].label}
              </Badge>
            )}
            
            <div className="flex space-x-1 p-1 bg-muted rounded-lg">
              {Object.entries(roleConfig).map(([role, config]) => (
                <Button
                  key={role}
                  variant={currentRole === role ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleRoleSwitch(role as UserRole)}
                  className="transition-smooth"
                >
                  {React.createElement(config.icon, { className: "w-4 h-4 mr-1" })}
                  {config.label}
                </Button>
              ))}
            </div>

            {currentRole && (
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="w-4 h-4 mr-1" />
                Exit Role
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};