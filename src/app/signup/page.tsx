import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PawPrint } from "lucide-react"

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)] bg-background px-4 py-12">
        <Card className="mx-auto max-w-sm w-full shadow-xl border">
            <CardHeader className="text-center">
                <Link href="/" className="inline-block mx-auto mb-4">
                    <PawPrint className="mx-auto h-12 w-12 text-primary" />
                </Link>
                <CardTitle className="text-2xl">Create an Account</CardTitle>
                <CardDescription>Join our community of pet lovers!</CardDescription>
            </CardHeader>
            <CardContent>
                <form className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                    <Label htmlFor="first-name">First name</Label>
                    <Input id="first-name" placeholder="Max" required />
                    </div>
                    <div className="grid gap-2">
                    <Label htmlFor="last-name">Last name</Label>
                    <Input id="last-name" placeholder="Robinson" required />
                    </div>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" />
                </div>
                <Button type="submit" className="w-full mt-2">
                    Create an account
                </Button>
                </form>
                <div className="mt-4 text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="underline text-primary hover:text-primary/80">
                    Log in
                </Link>
                </div>
            </CardContent>
        </Card>
    </div>
  )
}
