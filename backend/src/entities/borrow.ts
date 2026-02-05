export interface Borrow {
  id: string
  bookId: string
  readerId: string
  borrowDate: Date
  returnDate: Date
  returned: boolean
  createdAt: Date | null
  updatedAt: Date | null
}
