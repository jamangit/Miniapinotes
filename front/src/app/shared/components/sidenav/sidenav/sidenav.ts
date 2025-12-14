import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { NotesList } from '../../../../features/notes/pages/notes-list/notes-list/notes-list';
import { NoteService } from '../../../../core/services/note-service';
import { NoteStatus } from '../../../../core/enums/note-status.enum';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
declare var M: any;

@Component({
  selector: 'app-sidenav',
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive
],
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.css',
})
export class Sidenav implements AfterViewInit, OnInit{
  doneNotesCount = 0;
  trashNotesCount = 0;
  status = NoteStatus;

  constructor(private noteService: NoteService, private router: Router) {}

  showAll() { this.noteService.loadAllNotes(); }
  filter(s: NoteStatus) { 
    this.noteService.notes$.subscribe(notes => {
      this.doneNotesCount = notes.filter(n => n.status === NoteStatus.DONE).length;
      this.trashNotesCount = notes.filter(n => n.status === NoteStatus.TRASH).length;
    });
    this.noteService.loadAllNotes();
  }

  ngOnInit() {  }

  ngAfterViewInit() {
    const elems = document.querySelectorAll('.sidenav');

    Array.from(elems).forEach(elem => {
      M.Sidenav.init(elem, {
        edge: 'left',
        draggable: true
      });
    });
  }

  goToDone() {
    this.router.navigate(['/notes-done']);
  }

  goToTrash() {
    this.router.navigate(['/notes-trash']);
  }

}
