import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { revalidatePath } from "next/cache"

export default async function BooksPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/book`, {
    cache: "no-store",
  })
  const books = await res.json()

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="px-4 lg:px-6">
        <h1 className="text-xl font-semibold">Books</h1>
      </div>
      <BookCreateForm />
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-24">ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>ISBN</TableHead>
              <TableHead>Author</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {books?.length ? (
              books.map((b: any) => (
                <TableRow key={b.id}>
                  <TableCell>{b.id}</TableCell>
                  <TableCell>{b.title}</TableCell>
                  <TableCell>{b.isbn}</TableCell>
                  <TableCell>{b.authorName}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">
                  No books found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

function BookCreateForm() {
  async function action(formData: FormData) {
    'use server'
    const title = String(formData.get('title') || '')
    const isbn = String(formData.get('isbn') || '')
    const authorName = String(formData.get('authorName') || '')
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/book`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, isbn, authorName }),
    })
    revalidatePath('/dashboard/books')
  }
  return (
    <form action={action} className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-4 lg:px-6">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" required />
      </div>
      <div>
        <Label htmlFor="isbn">ISBN</Label>
        <Input id="isbn" name="isbn" required />
      </div>
      <div>
        <Label htmlFor="authorName">Author</Label>
        <Input id="authorName" name="authorName" required />
      </div>
      <div className="flex items-end">
        <Button type="submit" className="w-full">Add Book</Button>
      </div>
    </form>
  )
}
