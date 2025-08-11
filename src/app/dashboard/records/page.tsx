import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { revalidatePath } from "next/cache"

export default async function RecordsPage() {
  const [recordsRes, booksRes, usersRes] = await Promise.all([
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/borrowing`, { cache: "no-store" }),
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/book`, { cache: "no-store" }),
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/user`, { cache: "no-store" }),
  ])
  const [records, books, users] = await Promise.all([
    recordsRes.json(),
    booksRes.json(),
    usersRes.json(),
  ])

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="px-4 lg:px-6">
        <h1 className="text-xl font-semibold">Borrowing Records</h1>
      </div>
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-24">ID</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Book</TableHead>
              <TableHead>Issued</TableHead>
              <TableHead>Due</TableHead>
              <TableHead>Returned</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records?.length ? (
              records.map((r: any) => (
                <TableRow key={r.id}>
                  <TableCell>{r.id}</TableCell>
                  <TableCell>{r.user?.name ?? r.userId}</TableCell>
                  <TableCell>{r.book?.title ?? r.bookId}</TableCell>
                  <TableCell>{new Date(r.issuedDate).toLocaleDateString()}</TableCell>
                  <TableCell>{new Date(r.dueDate).toLocaleDateString()}</TableCell>
                  <TableCell>{r.returnedDate ? new Date(r.returnedDate).toLocaleDateString() : '-'}</TableCell>
                  <TableCell>{r.status}</TableCell>
                  <TableCell>
                    <form action={async () => {
                      'use server'
                      await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/borrowing/${r.id}/renew`, { method: 'POST' })
                      revalidatePath('/dashboard/records')
                    }}>
                      <Button type="submit" variant="outline" size="sm">Renew</Button>
                    </form>
                    <form action={async () => {
                      'use server'
                      await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/borrowing/${r.id}/return`, { method: 'POST' })
                      revalidatePath('/dashboard/records')
                    }}>
                      <Button type="submit" variant="outline" size="sm" className="ml-2">Return</Button>
                    </form>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center">
                  No records found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <BorrowingCreateForm users={users} books={books} />
    </div>
  )
}

function BorrowingCreateForm({ users, books }: { users: any[]; books: any[] }) {
  async function action(formData: FormData) {
    'use server'
    const userId = Number(formData.get('userId') || 0)
    const bookId = Number(formData.get('bookId') || 0)
    const dueDateStr = String(formData.get('dueDate') || '')
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/borrowing`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, bookId, dueDate: dueDateStr }),
    })
    revalidatePath('/dashboard/records')
  }
  return (
    <form action={action} className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-4 lg:px-6">
      <div>
        <label className="text-sm" htmlFor="userId">User</label>
        <select id="userId" name="userId" required className="mt-1 w-full rounded-md border px-3 py-2">
          <option value="">Select user</option>
          {users?.map((u: any) => (
            <option key={u.id} value={u.id}>{u.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm" htmlFor="bookId">Book</label>
        <select id="bookId" name="bookId" required className="mt-1 w-full rounded-md border px-3 py-2">
          <option value="">Select book</option>
          {books?.map((b: any) => (
            <option key={b.id} value={b.id}>{b.title}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm" htmlFor="dueDate">Due Date</label>
        <input id="dueDate" name="dueDate" type="date" className="mt-1 w-full rounded-md border px-3 py-2" />
      </div>
      <div className="flex items-end">
        <Button type="submit" className="w-full">Issue Book</Button>
      </div>
    </form>
  )
}
