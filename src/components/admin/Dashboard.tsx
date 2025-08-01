import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Package, 
  TrendingUp, 
  TrendingDown,
  Wrench,
  AlertCircle
} from 'lucide-react';

export const AdminDashboard = () => {
  const stats = [
    { title: 'Today\'s Sales', value: '$12,847', change: '+12.5%', icon: DollarSign, positive: true },
    { title: 'Transactions', value: '47', change: '+8.2%', icon: ShoppingBag, positive: true },
    { title: 'Customers', value: '1,284', change: '+3.1%', icon: Users, positive: true },
    { title: 'Low Stock Items', value: '23', change: '-2', icon: Package, positive: false },
  ];

  const recentSales = [
    { id: '1', customer: 'Sarah Johnson', amount: '$2,850', item: 'Diamond Engagement Ring', time: '2 hours ago' },
    { id: '2', customer: 'Mike Chen', amount: '$1,200', item: 'Gold Watch', time: '3 hours ago' },
    { id: '3', customer: 'Lisa Davis', amount: '$750', item: 'Pearl Necklace', time: '5 hours ago' },
  ];

  const pendingRepairs = [
    { id: '1', customer: 'Emma Wilson', item: 'Vintage Ring Restoration', status: 'In Progress', eta: '2 days' },
    { id: '2', customer: 'John Smith', item: 'Watch Band Replacement', status: 'Pending', eta: '1 day' },
    { id: '3', customer: 'Amy Brown', item: 'Necklace Repair', status: 'Ready', eta: 'Complete' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Complete overview of your jewelry store operations</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-elegant">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <div className="flex items-center mt-1">
                    {stat.positive ? (
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                    )}
                    <span className={`text-xs font-medium ${stat.positive ? 'text-green-500' : 'text-red-500'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Sales */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Recent Sales
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentSales.map((sale) => (
                    <div key={sale.id} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                      <div>
                        <p className="font-medium">{sale.customer}</p>
                        <p className="text-sm text-muted-foreground">{sale.item}</p>
                        <p className="text-xs text-muted-foreground">{sale.time}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg text-primary">{sale.amount}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pending Repairs */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Wrench className="w-5 h-5 mr-2" />
                  Pending Repairs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingRepairs.map((repair) => (
                    <div key={repair.id} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                      <div>
                        <p className="font-medium">{repair.customer}</p>
                        <p className="text-sm text-muted-foreground">{repair.item}</p>
                      </div>
                      <div className="text-right">
                        <Badge 
                          variant={repair.status === 'Ready' ? 'default' : repair.status === 'In Progress' ? 'secondary' : 'outline'}
                          className="mb-1"
                        >
                          {repair.status}
                        </Badge>
                        <p className="text-xs text-muted-foreground">{repair.eta}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Alerts */}
          <Card className="shadow-elegant border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center text-orange-600">
                <AlertCircle className="w-5 h-5 mr-2" />
                System Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center p-3 bg-orange-50 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-orange-500 mr-3" />
                  <div>
                    <p className="text-sm font-medium">Low Stock Alert</p>
                    <p className="text-xs text-muted-foreground">23 items are running low on stock</p>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-blue-500 mr-3" />
                  <div>
                    <p className="text-sm font-medium">Repair Deadline</p>
                    <p className="text-xs text-muted-foreground">3 repairs are due for completion today</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sales">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle>Sales Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Detailed sales reports and analytics would be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle>Inventory Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Complete inventory management interface would be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle>Advanced Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Comprehensive reporting dashboard would be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};