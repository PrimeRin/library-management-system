export default async function ReportsPage() {
  const [booksRes, usersRes, borrowingsRes] = await Promise.all([
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/book`, { cache: "no-store" }),
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/user`, { cache: "no-store" }),
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/borrowing`, { cache: "no-store" }),
  ])
  const [books, users, borrowings] = await Promise.all([
    booksRes.json(),
    usersRes.json(),
    borrowingsRes.json(),
  ])

  const totalBooks = books?.length ?? 0
  const totalUsers = users?.length ?? 0
  const activeBorrowings = (borrowings ?? []).filter((b: any) => b.status !== 'RETURNED').length

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="px-4 lg:px-6">
        <h1 className="text-xl font-semibold">Reports</h1>
      </div>
      <div className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-3 lg:px-6">
        <div className="rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">Total Books</div>
          <div className="text-2xl font-semibold">{totalBooks}</div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">Total Users</div>
          <div className="text-2xl font-semibold">{totalUsers}</div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">Active Borrowings</div>
          <div className="text-2xl font-semibold">{activeBorrowings}</div>
        </div>
      </div>
    </div>
  )
}
