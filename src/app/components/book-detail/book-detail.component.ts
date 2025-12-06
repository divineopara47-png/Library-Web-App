import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Book } from '../../models/book';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-detail.component.html',
  styleUrls: ['./book-detail.component.css']
})
export class BookDetailComponent implements OnInit {
  bookTitle: string = "";
  bookDetails: Book | undefined;

  books: Book[] = [
    { id: 1, title: 'Angular Essentials', author: { id: 1, name: 'John Doe' }, year: 2023 },
    { id: 2, title: 'RxJS in Action', author: { id: 2, name: 'Jane Smith' }, year: 2022 },
    { id: 3, title: 'TypeScript Deep Dive', author: { id: 3, name: 'Bart Simpson' }, year: 2021 }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.bookTitle = (this.route.snapshot.paramMap.get('title') || '').trim();
    this.bookDetails = this.books.find(
      book => book.title.toLowerCase() === this.bookTitle.toLowerCase()
    );
  }
}