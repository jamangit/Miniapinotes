import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NotesList } from '../notes-list/notes-list/notes-list';
import { NoteService } from '../../../../core/services/note-service';
declare var M: any;

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{

  constructor(private noteService: NoteService, private router: Router) {}

  ngOnInit(): void {
  
  }

  onPlusClick() {
    this.noteService.createEmptyNote().subscribe({
      next: (created) => {
        this.router.navigate(['/notes-create', created.id]);
      },
      error: (err) => console.error('Create empty note failed', err)
    });
  }
  
}
