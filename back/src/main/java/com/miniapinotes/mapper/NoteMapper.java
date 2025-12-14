package com.miniapinotes.mapper;

import org.springframework.stereotype.Component;

import com.miniapinotes.dto.NoteRequest;
import com.miniapinotes.dto.NoteResponse;
import com.miniapinotes.model.Note;


@Component
public class NoteMapper {
	
	public NoteResponse toDto(Note note) {	
		if (note == null) return null;
		return NoteResponse.builder()
                .id(note.getId())
                .title(note.getTitle())
                .description(note.getDescription())
                .status(note.getStatus())
                .createdAt(note.getCreatedAt())
                .updatedAt(note.getUpdatedAt())
                .build();        
	}
	
	public Note toEntity(NoteRequest req) {
		if (req == null) return null;
		return Note.builder()
                .title(req.getTitle())
                .description(req.getDescription())
                .status(req.getStatus()) 
                .build();
    }
	
	public void updateEntityFromDto(Note note, NoteRequest req) {
		if (req.getTitle() != null) note.setTitle(req.getTitle());
        if (req.getDescription() != null) note.setDescription(req.getDescription());
        if (req.getStatus() != null) note.setStatus(req.getStatus());
    }
	
}
