import { Routes } from '@angular/router';
import { LibraryComponent } from './components/library/library.component';
import { AboutComponent } from './components/about/about.component';
import { BookDetailComponent } from './components/book-detail/book-detail.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';

export const routes: Routes = [
  { path: '', redirectTo: '/library', pathMatch: 'full' },
  { path: 'library', component: LibraryComponent },
  { path: 'about', component: AboutComponent },
  { path: 'book/:title', component: BookDetailComponent },
  { path: '**', component: PageNotFoundComponent }
];