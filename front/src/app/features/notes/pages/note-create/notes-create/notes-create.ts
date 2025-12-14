import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from "@angular/router";
import { Note } from '../../../../../core/models/note.model';
import { NoteService } from '../../../../../core/services/note-service';
import { NoteStatus } from '../../../../../core/enums/note-status.enum';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notes-create',
  imports: [
    FormsModule, ReactiveFormsModule, CommonModule,
    
],
  templateUrl: './notes-create.html',
  styleUrl: './notes-create.css',
})
export class NotesCreate implements OnInit {
  note!: Note;
  loaded = false;
  mode: 'create' | 'edit' = 'create';
  isEditMode = false;


  originalTitle = '';
  originalDescription = '';

  constructor(private noteService: NoteService, private route: ActivatedRoute, private router: Router, private fb: FormBuilder) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
        this.isEditMode = true;

        this.noteService.getNoteById(id).subscribe(n => {
        this.note = n;
        this.mode = n.status === NoteStatus.DONE ? 'edit' : 'create';
        this.originalTitle = n.title ?? '';
        this.originalDescription = n.description ?? ''
        this.loaded = true;
      });
    }
  }

  hasChanges() {
    return (
      this.note.title.trim() !== this.originalTitle.trim() ||
      this.note.description.trim() !== this.originalDescription.trim()
    );
  }

  canSave() {
    return (this.note.title && this.note.title.trim() !== '') || (this.note.description && this.note.description.trim() !== '');
  }

  save() {
    if (!this.note) return;

    this.noteService.updateNote(this.note.id, {title: this.note.title,description: this.note.description}).subscribe(updated => {
      this.noteService.markDone(updated.id).subscribe(() => {
          this.router.navigate(['/']);
        });;
    });
    this.router.navigate(['/']);
  }

  cancel() {
    if (this.mode === 'create') {
      if (!this.note.title && !this.note.description) {
        this.noteService.deleteNote(this.note.id).subscribe(() => {
          this.router.navigate(['/']);
        });
        return;
      }
    } else {
      this.router.navigate(['/'])
    }
  }

  update() {
    if (!this.hasChanges()) return;

    this.noteService.updateNote(this.note.id, {
      title: this.note.title,
      description: this.note.description
    }).subscribe(() => {
      this.router.navigate(['/notes-details', this.note.id]);
    });
  }
}
