import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

const mockOrders = [
    { id: "ORD001", date: "2023-10-26", total: 124.98, status: "Shipped" },
    { id: "ORD002", date: "2023-10-20", total: 89.99, status: "Delivered" },
    { id: "ORD003", date: "2023-09-15", total: 249.99, status: "Delivered" },
]

export default function AccountPage() {
  return (
    <div className="container py-8 md:py-12">
        <h1 className="text-3xl md:text-4xl font-bold font-headline mb-8">
            My Account
        </h1>
        <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">User Profile</CardTitle>
                        <CardDescription>Manage your personal information.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <p className="font-semibold">Name</p>
                            <p className="text-muted-foreground">John Doe</p>
                        </div>
                        <div>
                            <p className="font-semibold">Email</p>
                            <p className="text-muted-foreground">you@example.com</p>
                        </div>
                        <Button variant="outline" className="w-full">Edit Profile</Button>
                        <Button variant="ghost" className="w-full text-destructive hover:text-destructive">Logout</Button>
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Order History</CardTitle>
                        <CardDescription>View your past orders.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {mockOrders.map(order => (
                                <div key={order.id}>
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="font-semibold">Order {order.id}</p>
                                            <p className="text-sm text-muted-foreground">Date: {order.date}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold">${order.total.toFixed(2)}</p>
                                            <p className="text-sm text-green-600">{order.status}</p>
                                        </div>
                                    </div>
                                    <Separator className="my-4" />
                                </div>
                            ))}
                        </div>
                        <Button asChild variant="link">
                            <Link href="#">View all orders</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  )
}
