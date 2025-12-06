import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Book } from '../../models/book';
import { Author } from '../../models/author';

@Component({
  selector: 'app-library',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],  // ← CHANGED
  templateUrl: './library.component.html',
  styleUrls: ['./library.component.css']
})
export class LibraryComponent {
  showBooks = true;
  toggleBooks() {
    this.showBooks = !this.showBooks;
  }

  newTitle = '';
  newYear: number | null = null;
  selectedAuthorId = 1;

  authors: Author[] = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Bart Simpson' }
  ];

  addBook() {
    if (!this.newTitle.trim() || !this.newYear) return;
    const author = this.authors.find(a => a.id === this.selectedAuthorId)!;
    const newId = Math.max(...this.books.map(b => b.id), 0) + 1;
    this.books.push({ id: newId, title: this.newTitle.trim(), author, year: this.newYear });
    this.newTitle = '';
    this.newYear = null;
    this.selectedAuthorId = 1;
  }

  deleteBook(id: number) {
    this.books = this.books.filter(b => b.id !== id);
  }

  books: Book[] = [
    { id: 1, title: 'Angular Essentials', author: { id: 1, name: 'John Doe' }, year: 2023 },
    { id: 2, title: 'RxJS in Action', author: { id: 2, name: 'Jane Smith' }, year: 2022 },
    { id: 3, title: 'TypeScript Deep Dive', author: { id: 3, name: 'Bart Simpson' }, year: 2021 }
  ];
}