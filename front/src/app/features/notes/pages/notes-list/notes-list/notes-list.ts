import { Component, OnInit } from '@angular/core';
import { Note } from '../../../../../core/models/note.model'
import { CommonModule, formatDate } from '@angular/common';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NoteService } from '../../../../../core/services/note-service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-notes-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notes-list.html',
  styleUrl: './notes-list.css',
})
export class NotesList implements OnInit {
  notes: Note[] = [];
  mode: 'done' | 'trash' = 'done';

  constructor(private noteService: NoteService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit(){
   
    this.mode = this.route.snapshot.data['mode'] || 'done';

    this.noteService.notes$.subscribe(rawNotes => {
      const cleaned = (rawNotes || []).map(n => ({
        ...n,
        title: (n.title ?? '').trim(),
        description: (n.description ?? '').replace(/[\n\r]+/g, ' ').trim(),
        createdDate: n.createdAt?.split('T')[0] ?? ''
      }));

      this.notes =
        this.mode === 'done'
          ? cleaned.filter(n => n.status === 'DONE')
          : cleaned.filter(n => n.status === 'TRASH');
    });
    this.noteService.loadAllNotes();
  }

  goToDetails(note: Note) {
    if (note?.id) {
      this.router.navigate(['/notes-details', note.id], {
        queryParams: { mode: this.mode } 
      });
    }
  }
  
}
