import { Routes } from '@angular/router';
import { Home } from './features/notes/pages/home/home';
import { NotesCreate } from './features/notes/pages/note-create/notes-create/notes-create';
import { NotesList } from './features/notes/pages/notes-list/notes-list/notes-list';
import { NotesDetails } from './features/notes/pages/note-details/notes-details/notes-details';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'home', component: Home },
    { path: 'notes-create/:id', component: NotesCreate},
    { path: 'notes-done', component: NotesList, data : { mode: 'done' } },
    { path: 'notes-trash', component: NotesList, data : { mode: 'trash' } },
    { path: 'notes-details/:id', component: NotesDetails }
];
