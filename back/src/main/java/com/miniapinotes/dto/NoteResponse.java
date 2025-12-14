package com.miniapinotes.dto;

import java.time.LocalDateTime;

import com.miniapinotes.model.NoteStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NoteResponse {
	
	private Long id;
    private String title;
    private String description;
    private NoteStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

}
