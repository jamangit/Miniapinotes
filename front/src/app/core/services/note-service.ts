import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Note, NoteRequest } from '../models/note.model';
import { NoteStatus } from '../enums/note-status.enum';

@Injectable({
  providedIn: 'root',
})
export class NoteService {
  
  private api = 'http://localhost:8080/api/notes';

  private notesSubject = new BehaviorSubject<Note[]>([]);
  notes$ = this.notesSubject.asObservable();

  constructor(private http: HttpClient) {}

  loadAllNotes(): void {
    this.http.get<Note[]>(this.api).subscribe(n => this.notesSubject.next(n));
  }

  loadNotesByStatus(status: NoteStatus | null): void {
    const url = status ? `${this.api}?status=${status}` : this.api;
    this.http.get<Note[]>(url).subscribe(n => this.notesSubject.next(n));
  }

  createEmptyNote(): Observable<Note> {
    const url = `${this.api}/empty`;
    return this.http.post<Note>(url, {}).pipe(tap(n => this.notesSubject.next([...this.notesSubject.value, n])));
  }

  createNote(payload: NoteRequest): Observable<Note> {
    return this.http.post<Note>(this.api, payload).pipe(tap(n => this.notesSubject.next([...this.notesSubject.value, n])));
  }

  getNoteById(id: number): Observable<Note> {
    return this.http.get<Note>(`${this.api}/${id}`);
  }

  updateNote(id: number, payload: NoteRequest): Observable<Note> {
    return this.http.put<Note>(`${this.api}/${id}`, payload).pipe(
      tap(updated => {
        const updatedList = this.notesSubject.value.map(n => n.id === updated.id ? updated : n);
        this.notesSubject.next(updatedList);
      })
    );
  }

  changeStatus(id: number, status: NoteStatus): Observable<Note> {
    return this.http.patch<Note>(`${this.api}/${id}/status?status=${status}`, {})
    .pipe(tap(updated => {
      const updatedList = this.notesSubject.value.map(n => n.id === updated.id ? updated : n);
        this.notesSubject.next(updatedList);
        this.loadAllNotes();
      })
    );
  }

  markDone(id: number): Observable<Note> { return this.changeStatus(id, NoteStatus.DONE);}
  markTrash(id: number): Observable<Note> { return this.changeStatus(id, NoteStatus.TRASH);}
  markActive(id: number): Observable<Note> { return this.changeStatus(id, NoteStatus.ACTIVE);}
  
  deleteNote(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`).pipe(
      tap(() => {
        const updated = this.notesSubject.value.filter(n => n.id !== id);
        this.notesSubject.next(updated);
      })
    );
  }

}
