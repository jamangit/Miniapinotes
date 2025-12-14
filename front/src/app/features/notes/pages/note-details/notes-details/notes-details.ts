import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Note } from '../../../../../core/models/note.model';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NoteService } from '../../../../../core/services/note-service';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-notes-details',
  imports: [CommonModule, FormsModule],
  templateUrl: './notes-details.html',
  styleUrl: './notes-details.css',
})
export class NotesDetails implements OnInit {
  note?: Note;
  mode: 'done' | 'trash' = 'done';

  constructor(private route: ActivatedRoute, private noteService: NoteService, private router: Router, private location: Location) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.mode = this.route.snapshot.queryParamMap.get('mode') as any || 'done';

    if (id) {
      this.noteService.getNoteById(id).subscribe({
        next: (data) => {
          this.note = data;
        },
        error: (err) => console.error('Erreur récupération note:', err)
      });
    }
  }

  markTrash() {
    const confirmed = window.confirm("Voulez-vous vraiment déplacer cette note vers la corbeille ?");
    if (confirmed) {
        this.noteService.markTrash(this.note!.id).subscribe(() => {
        alert("Note déplacée vers la corbeille !");
        this.router.navigate(['/notes-done']); 
      }); 
    } else {
      this.router.navigate(['/notes-details', this.note!.id], {
        queryParams: { mode: this.mode } 
      });
    }
  }

  goBack() {
    this.location.back()
  }

  markDone() {
    const confirmed = window.confirm("Voulez-vous vraiment restaurer cette note ?");
    if (confirmed) {
        this.noteService.markDone(this.note!.id).subscribe(() => {
        alert("Note restaurée !");
        this.router.navigate(['/notes-trash']); 
      }); 
    } else {
      this.router.navigate(['/notes-details', this.note!.id], {
        queryParams: { mode: this.mode } 
      });
    }
  }

  deletePermanently() {
    const confirmed = window.confirm("Voulez-vous vraiment supprimer définitivement cette note ?");
    if (confirmed) {
        this.noteService.deleteNote(this.note!.id).subscribe(() => {
        alert("Note supprimée définitivement !");
        this.router.navigate(['/notes-trash']); 
      }); 
    } else {
      this.router.navigate(['/notes-details', this.note!.id], {
        queryParams: { mode: this.mode } 
      });
    }
  }

  editNote() {
    this.router.navigate(['/notes-create', this.note!.id]);
  }

  downloadNote() {
    const confirmed = window.confirm("Télécharger la note ?");
    if(confirmed) {
      if (!this.note) return;
        const doc = new jsPDF();
        
        doc.setFontSize(18);
        doc.text(this.note.title, 10, 20);

        doc.setFontSize(12);
        const text = doc.splitTextToSize(this.note.description, 180);
        doc.text(text, 10, 40);

        const fileName = `${this.note.title || 'note'}.pdf`;
        doc.save(fileName);

    } else {
      this.router.navigate(['/notes-details', this.note!.id], {
        queryParams: { mode: this.mode } 
      });
    }
  }
}
