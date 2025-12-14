package com.miniapinotes.dto;

import com.miniapinotes.model.NoteStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NoteRequest {
	
    private String title;
    private String description;
    private NoteStatus status;
}
