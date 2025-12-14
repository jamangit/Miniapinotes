package com.miniapinotes.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.miniapinotes.model.Note;
import com.miniapinotes.model.NoteStatus;

public interface NoteRepository extends JpaRepository<Note, Long> {
	
	List<Note> findByStatus(NoteStatus status);
	
	List<Note> findByStatusIn(List<NoteStatus> statusList);
	
}
