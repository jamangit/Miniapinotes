import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotesDetails } from './notes-details';

describe('NotesDetails', () => {
  let component: NotesDetails;
  let fixture: ComponentFixture<NotesDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotesDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotesDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
