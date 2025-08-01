import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ShoppingCart, 
  Search, 
  Plus, 
  Users, 
  CreditCard,
  Scan,
  Calculator,
  History
} from 'lucide-react';

export const SalesDashboard = () => {
  const [cartItems, setCartItems] = useState([
    { id: '1', name: 'Diamond Solitaire Ring', price: 2850, quantity: 1, sku: 'DR001' },
    { id: '2', name: 'Gold Chain Necklace', price: 480, quantity: 1, sku: 'GN003' },
  ]);

  const recentCustomers = [
    { id: '1', name: 'Sarah Johnson', phone: '(555) 123-4567', lastVisit: '2024-01-15', totalSpent: 5670 },
    { id: '2', name: 'Mike Chen', phone: '(555) 987-6543', lastVisit: '2024-01-14', totalSpent: 3240 },
    { id: '3', name: 'Lisa Davis', phone: '(555) 456-7890', lastVisit: '2024-01-13', totalSpent: 1890 },
  ];

  const todaysSales = [
    { id: '1', time: '2:30 PM', customer: 'Emma Wilson', amount: 1250, items: 2 },
    { id: '2', time: '1:15 PM', customer: 'John Smith', amount: 750, items: 1 },
    { id: '3', time: '11:45 AM', customer: 'Amy Brown', amount: 2100, items: 3 },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.0875; // 8.75% tax
  const total = subtotal + tax;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Sales Terminal</h1>
        <p className="text-muted-foreground">Process transactions and manage customer relationships</p>
      </div>

      {/* Main POS Interface */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Product Search & Cart */}
        <div className="lg:col-span-2 space-y-6">
          {/* Product Search */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="w-5 h-5 mr-2" />
                Add Products
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-2 mb-4">
                <Input placeholder="Search by name, SKU, or scan barcode..." className="flex-1" />
                <Button variant="outline" size="icon">
                  <Scan className="w-4 h-4" />
                </Button>
                <Button>
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </div>
              
              {/* Quick Access Items */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { name: 'Diamond Ring', price: '$2,850', sku: 'DR001' },
                  { name: 'Gold Necklace', price: '$750', sku: 'GN002' },
                  { name: 'Pearl Earrings', price: '$320', sku: 'PE005' },
                  { name: 'Silver Bracelet', price: '$180', sku: 'SB008' },
                  { name: 'Sapphire Ring', price: '$1,650', sku: 'SR003' },
                  { name: 'Tennis Bracelet', price: '$2,200', sku: 'TB001' },
                ].map((product, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-20 p-3 flex flex-col items-start"
                  >
                    <span className="font-medium text-sm">{product.name}</span>
                    <span className="text-primary font-bold">{product.price}</span>
                    <span className="text-xs text-muted-foreground">{product.sku}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Shopping Cart */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Current Sale
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mb-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${item.price.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {cartItems.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No items in cart</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Checkout Panel */}
        <div className="space-y-6">
          {/* Customer Selection */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Customer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Input placeholder="Search customer..." />
                <Button variant="outline" className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  New Customer
                </Button>
                <div className="text-center">
                  <Badge variant="secondary">Walk-in Customer</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Total Calculation */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calculator className="w-5 h-5 mr-2" />
                Sale Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8.75%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <hr />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
                
                <Button className="w-full mt-4" size="lg" disabled={cartItems.length === 0}>
                  <CreditCard className="w-4 h-4 mr-2" />
                  Process Payment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Tabs */}
      <Tabs defaultValue="customers" className="mt-8">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="customers">Recent Customers</TabsTrigger>
          <TabsTrigger value="sales">Today's Sales</TabsTrigger>
        </TabsList>

        <TabsContent value="customers">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle>Recent Customers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentCustomers.map((customer) => (
                  <div key={customer.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                    <div>
                      <p className="font-medium">{customer.name}</p>
                      <p className="text-sm text-muted-foreground">{customer.phone}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">${customer.totalSpent.toLocaleString()} total</p>
                      <p className="text-xs text-muted-foreground">{customer.lastVisit}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sales">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center">
                <History className="w-5 h-5 mr-2" />
                Today's Sales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {todaysSales.map((sale) => (
                  <div key={sale.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                    <div>
                      <p className="font-medium">{sale.customer}</p>
                      <p className="text-sm text-muted-foreground">{sale.time} • {sale.items} items</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">${sale.amount.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};