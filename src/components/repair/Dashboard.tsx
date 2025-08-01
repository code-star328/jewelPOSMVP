import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Wrench, 
  Plus, 
  Search, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Camera,
  Phone,
  Calendar
} from 'lucide-react';

export const RepairDashboard = () => {
  const [selectedStatus, setSelectedStatus] = useState('all');

  const repairTickets = [
    {
      id: 'RPR-001',
      customer: 'Sarah Johnson',
      phone: '(555) 123-4567',
      item: 'Vintage Diamond Ring',
      type: 'Stone Tightening',
      status: 'in-progress',
      priority: 'high',
      dateReceived: '2024-01-15',
      estimatedCompletion: '2024-01-18',
      estimatedCost: 150,
      notes: 'Customer concerned about loose prong. Inspect all settings.',
      technician: 'Mike Rodriguez'
    },
    {
      id: 'RPR-002',
      customer: 'John Smith',
      phone: '(555) 987-6543',
      item: 'Rolex Submariner',
      type: 'Band Replacement',
      status: 'pending',
      priority: 'medium',
      dateReceived: '2024-01-16',
      estimatedCompletion: '2024-01-19',
      estimatedCost: 280,
      notes: 'Original band worn. Customer prefers OEM replacement.',
      technician: 'Lisa Chen'
    },
    {
      id: 'RPR-003',
      customer: 'Emma Wilson',
      phone: '(555) 456-7890',
      item: 'Pearl Necklace',
      type: 'Restringing',
      status: 'completed',
      priority: 'low',
      dateReceived: '2024-01-12',
      estimatedCompletion: '2024-01-15',
      estimatedCost: 85,
      actualCost: 90,
      notes: 'Complete restring with silk thread. Added new clasp.',
      technician: 'Mike Rodriguez'
    },
    {
      id: 'RPR-004',
      customer: 'Amy Brown',
      phone: '(555) 321-9876',
      item: 'Gold Tennis Bracelet',
      type: 'Cleaning & Polish',
      status: 'ready-for-pickup',
      priority: 'low',
      dateReceived: '2024-01-14',
      estimatedCompletion: '2024-01-16',
      estimatedCost: 45,
      actualCost: 45,
      notes: 'Ultrasonic cleaning completed. Ready for customer pickup.',
      technician: 'Lisa Chen'
    }
  ];

  const statusConfig = {
    pending: { label: 'Pending', variant: 'outline' as const, color: 'text-orange-600' },
    'in-progress': { label: 'In Progress', variant: 'secondary' as const, color: 'text-blue-600' },
    completed: { label: 'Completed', variant: 'default' as const, color: 'text-green-600' },
    'ready-for-pickup': { label: 'Ready for Pickup', variant: 'default' as const, color: 'text-purple-600' }
  };

  const priorityConfig = {
    low: { label: 'Low', color: 'text-green-600' },
    medium: { label: 'Medium', color: 'text-yellow-600' },
    high: { label: 'High', color: 'text-red-600' }
  };

  const filteredTickets = selectedStatus === 'all' 
    ? repairTickets 
    : repairTickets.filter(ticket => ticket.status === selectedStatus);

  const stats = {
    pending: repairTickets.filter(t => t.status === 'pending').length,
    inProgress: repairTickets.filter(t => t.status === 'in-progress').length,
    completed: repairTickets.filter(t => t.status === 'completed').length,
    readyForPickup: repairTickets.filter(t => t.status === 'ready-for-pickup').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Repair Workshop</h1>
          <p className="text-muted-foreground">Manage repair tickets and track service progress</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Repair Ticket
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-elegant">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-orange-600">{stats.pending}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-elegant">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
              </div>
              <Wrench className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-elegant">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-elegant">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Ready for Pickup</p>
                <p className="text-2xl font-bold text-purple-600">{stats.readyForPickup}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters & Search */}
      <Card className="shadow-elegant">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input 
                placeholder="Search by ticket ID, customer name, or item..." 
                className="w-full"
              />
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tickets</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="ready-for-pickup">Ready for Pickup</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Repair Tickets */}
      <div className="grid gap-6">
        {filteredTickets.map((ticket) => (
          <Card key={ticket.id} className="shadow-elegant">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Badge variant="outline">{ticket.id}</Badge>
                  <Badge 
                    variant={statusConfig[ticket.status].variant}
                    className={statusConfig[ticket.status].color}
                  >
                    {statusConfig[ticket.status].label}
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className={priorityConfig[ticket.priority].color}
                  >
                    {priorityConfig[ticket.priority].label} Priority
                  </Badge>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Camera className="w-4 h-4 mr-1" />
                    Photos
                  </Button>
                  <Button variant="outline" size="sm">
                    <Phone className="w-4 h-4 mr-1" />
                    Call
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">{ticket.customer}</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Phone:</span> {ticket.phone}</p>
                    <p><span className="font-medium">Item:</span> {ticket.item}</p>
                    <p><span className="font-medium">Repair Type:</span> {ticket.type}</p>
                    <p><span className="font-medium">Technician:</span> {ticket.technician}</p>
                  </div>
                </div>
                
                <div>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Date Received:</span> {ticket.dateReceived}</p>
                    <p><span className="font-medium">Est. Completion:</span> {ticket.estimatedCompletion}</p>
                    <p><span className="font-medium">Estimated Cost:</span> ${ticket.estimatedCost}</p>
                    {ticket.actualCost && (
                      <p><span className="font-medium">Actual Cost:</span> ${ticket.actualCost}</p>
                    )}
                  </div>
                  
                  <div className="mt-4">
                    <p className="font-medium text-sm mb-1">Notes:</p>
                    <p className="text-sm text-muted-foreground bg-muted/20 p-2 rounded">
                      {ticket.notes}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-2 mt-4 pt-4 border-t">
                {ticket.status === 'pending' && (
                  <Button variant="outline" size="sm">
                    Start Work
                  </Button>
                )}
                {ticket.status === 'in-progress' && (
                  <Button variant="outline" size="sm">
                    Mark Complete
                  </Button>
                )}
                {ticket.status === 'completed' && (
                  <Button variant="outline" size="sm">
                    Ready for Pickup
                  </Button>
                )}
                {ticket.status === 'ready-for-pickup' && (
                  <Button variant="outline" size="sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    Schedule Pickup
                  </Button>
                )}
                <Button variant="outline" size="sm">
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};