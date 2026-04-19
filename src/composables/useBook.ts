import axios from 'axios'
import { ref } from 'vue'
import type { Book } from '../models/book'

const API_URL = 'http://localhost:8000/api/books'

export function useBook() {
  const books = ref<Book[]>([])
  const loading = ref(false)

  const getBooks = async () => {
  loading.value = true
  try {
    const res = await axios.get(API_URL)

    console.log("FULL RESPONSE:", res.data)

    // ✅ HANDLE SEMUA KEMUNGKINAN RESPONSE
    if (Array.isArray(res.data)) {
      books.value = res.data
    } else if (Array.isArray(res.data.data)) {
      books.value = res.data.data
    } else if (res.data.data) {
      books.value = [res.data.data]
    } else {
      books.value = []
    }

    console.log("BOOKS FINAL:", books.value)

  } catch (err) {
    console.error("ERROR GET:", err)
  } finally {
    loading.value = false
  }
}

  const createBook = async (data: Book) => {
    await axios.post(API_URL, data)
    await getBooks()
  }

  const updateBook = async (id: number, data: Book) => {
    await axios.put(`${API_URL}/${id}`, data)
    await getBooks()
  }

  const deleteBook = async (id: number) => {
    await axios.delete(`${API_URL}/${id}`)
    await getBooks()
  }

  return {
    books,
    loading,
    getBooks,
    createBook,
    updateBook,
    deleteBook
  }
}
