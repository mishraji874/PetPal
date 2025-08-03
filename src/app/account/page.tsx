import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Home, LogOut, User } from "lucide-react";

const mockOrders = [
    { id: 'ORD001', date: '2023-10-26', status: 'Delivered', total: '₹2,398.00' },
    { id: 'ORD002', date: '2023-11-15', status: 'Shipped', total: '₹899.00' },
    { id: 'ORD003', date: '2023-11-20', status: 'Processing', total: '₹1,299.00' },
]

const mockAddresses = [
    { name: 'Home', address: '123, Palm Meadows, Juhu, Mumbai, 400049' },
    { name: 'Office', address: '456, WeWork, BKC, Mumbai, 400051' },
]

export default function AccountPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold font-headline">My Account</h1>
                    <p className="text-muted-foreground">Manage your orders, addresses, and personal details.</p>
                </div>
                <Button variant="outline"><LogOut className="mr-2 h-4 w-4"/> Logout</Button>
            </div>
            
            <Tabs defaultValue="orders" className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
                    <TabsTrigger value="orders"><FileText className="mr-2 h-4 w-4"/> Orders</TabsTrigger>
                    <TabsTrigger value="addresses"><Home className="mr-2 h-4 w-4"/> Addresses</TabsTrigger>
                </TabsList>
                <TabsContent value="orders">
                    <Card>
                        <CardHeader>
                            <CardTitle>Order History</CardTitle>
                            <CardDescription>View the status of your past and current orders.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Order ID</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Total</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {mockOrders.map(order => (
                                        <TableRow key={order.id}>
                                            <TableCell className="font-medium">{order.id}</TableCell>
                                            <TableCell>{order.date}</TableCell>
                                            <TableCell>{order.status}</TableCell>
                                            <TableCell className="text-right">{order.total}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="addresses">
                    <Card>
                        <CardHeader>
                             <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Manage Addresses</CardTitle>
                                    <CardDescription>Add or edit your shipping addresses.</CardDescription>
                                </div>
                                <Button>Add New Address</Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           {mockAddresses.map(addr => (
                             <Card key={addr.name} className="p-4 flex justify-between items-start">
                                <div>
                                    <p className="font-semibold">{addr.name}</p>
                                    <p className="text-muted-foreground">{addr.address}</p>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm">Edit</Button>
                                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">Delete</Button>
                                </div>
                            </Card>
                           ))}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
