<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useBook } from './composables/useBook'
import BookForm from './components/BookForm.vue'
import type { Book } from './models/book'

// ambil semua function dari composable
const { books, loading, getBooks, createBook, updateBook, deleteBook } = useBook()

const showForm = ref(false)
const selectedBook = ref<Book | null>(null)

// 🔥 ambil data saat pertama load
onMounted(async () => {
  await getBooks()
})

// buka form create
const openCreate = () => {
  selectedBook.value = null
  showForm.value = true
}

// buka form edit
const openEdit = (book: Book) => {
  selectedBook.value = book
  showForm.value = true
}

// 🔥 SAVE (CREATE / UPDATE)
const saveBook = async (data: Book) => {
  try {
    if (selectedBook.value?.id) {
      await updateBook(selectedBook.value.id, data)
      console.log("BERHASIL UPDATE")
    } else {
      await createBook(data)
      console.log("BERHASIL CREATE")
    }

    await getBooks() // 🔥 pastikan refresh
    showForm.value = false

  } catch (err) {
    console.error("ERROR SAVE:", err)
  }
}

// 🔥 DELETE (PAKAI KONFIRMASI)
const removeBook = async (id: number) => {
  if (confirm('Yakin hapus data?')) {
    try {
      await deleteBook(id)
      console.log("BERHASIL DELETE")

      await getBooks() // 🔥 refresh lagi

    } catch (err) {
      console.error("ERROR DELETE:", err)
    }
  }
}
</script>

<template>
  <div>
    <h1>Books</h1>

    <button @click="openCreate">+ Create</button>

    <p v-if="loading">Loading...</p>

    <table border="1" cellpadding="8">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Author</th>
          <th>Year</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="book in books" :key="book.id">
          <td>{{ book.id }}</td>
          <td>{{ book.title }}</td>
          <td>{{ book.author }}</td>
          <td>{{ book.year }}</td>
          <td>
            <button @click="openEdit(book)">Edit</button>
            <button @click="removeBook(book.id!)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- POPUP FORM -->
    <BookForm
      :show="showForm"
      :book="selectedBook"
      @close="showForm = false"
      @save="saveBook"
    />
  </div>
</template>