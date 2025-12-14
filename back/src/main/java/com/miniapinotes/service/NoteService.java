package com.miniapinotes.service;

import java.util.List;

import com.miniapinotes.dto.NoteResponse;
import com.miniapinotes.dto.NoteRequest;
import com.miniapinotes.model.NoteStatus;

public interface NoteService {
	
    NoteResponse create(NoteRequest request);
    
    NoteResponse createEmpty();

    List<NoteResponse> getAll();
    
    List<NoteResponse> getByStatus(NoteStatus status);

    NoteResponse getById(Long id);

    NoteResponse update(Long id, NoteRequest request);
    
    NoteResponse changeStatus(Long id, NoteStatus status);
    
    NoteResponse markDone(Long id);
    
    NoteResponse markTrash(Long id);

    void deleteDefinitely(Long id);

}
