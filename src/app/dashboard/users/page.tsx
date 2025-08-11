import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"
import { revalidatePath } from "next/cache"

export default async function UsersPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/user`, {
    cache: "no-store",
  })
  const users = await res.json()

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="px-4 lg:px-6">
        <h1 className="text-xl font-semibold">Users</h1>
      </div>
      <UserCreateForm />
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-24">ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Gender</TableHead>
              <TableHead>Class</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users?.length ? (
              users.map((u: any) => (
                <TableRow key={u.id}>
                  <TableCell>{u.id}</TableCell>
                  <TableCell>{u.name}</TableCell>
                  <TableCell>{u.email ?? "-"}</TableCell>
                  <TableCell>{u.role}</TableCell>
                  <TableCell>{u.gender}</TableCell>
                  <TableCell>{u.class?.className ?? "-"}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No users found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

function UserCreateForm() {
  async function action(formData: FormData) {
    'use server'
    const name = String(formData.get('name') || '')
    const email = String(formData.get('email') || '')
    const role = String(formData.get('role') || 'STUDENT')
    const gender = String(formData.get('gender') || 'OTHER')
    const phoneNo = String(formData.get('phoneNo') || '')
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/user`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, role, gender, phoneNo }),
    })
    revalidatePath('/dashboard/users')
  }
  return (
    <form action={action} className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-6 lg:px-6">
      <div>
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" required />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" />
      </div>
      <div>
        <Label htmlFor="phoneNo">Phone</Label>
        <Input id="phoneNo" name="phoneNo" />
      </div>
      <div>
        <Label>Role</Label>
        <Select name="role" defaultValue="STUDENT">
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="ADMIN">ADMIN</SelectItem>
            <SelectItem value="TEACHER">TEACHER</SelectItem>
            <SelectItem value="STUDENT">STUDENT</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Gender</Label>
        <Select name="gender" defaultValue="OTHER">
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="MALE">MALE</SelectItem>
            <SelectItem value="FEMALE">FEMALE</SelectItem>
            <SelectItem value="OTHER">OTHER</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-end">
        <Button type="submit" className="w-full">Add User</Button>
      </div>
    </form>
  )
}
