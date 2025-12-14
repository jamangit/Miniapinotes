import { NoteStatus } from "../enums/note-status.enum";

export interface Note {
  id: number;
  title: string;
  description: string;
  status: NoteStatus
  createdAt: string;
  updatedAt: string;
}

export interface NoteRequest {
  title?: string;
  description?: string;
  statut?: NoteStatus;
}