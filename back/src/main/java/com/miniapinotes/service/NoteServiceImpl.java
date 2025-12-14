package com.miniapinotes.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.miniapinotes.dto.NoteResponse;
import com.miniapinotes.dto.NoteRequest;
import com.miniapinotes.exception.NoteNotFoundException;
import com.miniapinotes.mapper.NoteMapper;
import com.miniapinotes.model.Note;
import com.miniapinotes.model.NoteStatus;
import com.miniapinotes.repository.NoteRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class NoteServiceImpl implements NoteService {
	
	private final NoteRepository repository;
	private final NoteMapper mapper;
	
	@Override
	public NoteResponse create(NoteRequest req) { 
		Note note = mapper.toEntity(req);
		if (note.getStatus() == null) note.setStatus(NoteStatus.ACTIVE);
        Note saved = repository.save(note);
        
        return mapper.toDto(saved);
	}
	
	@Override
    public NoteResponse createEmpty() {
        Note note = Note.builder()
                .title(null)
                .description(null)
                .status(NoteStatus.ACTIVE)
                .build();
        Note saved = repository.save(note);
        return mapper.toDto(saved);
    }

	@Override
    public List<NoteResponse> getAll() {
        return repository.findAll()
                .stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<NoteResponse> getByStatus(NoteStatus status) {
        return repository.findByStatus(status)
                .stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public NoteResponse getById(Long id) {
        Note note = repository.findById(id).orElseThrow(() -> new NoteNotFoundException(id));
        return mapper.toDto(note);
    }

    @Override
    public NoteResponse update(Long id, NoteRequest req) {
        Note note = repository.findById(id).orElseThrow(() -> new NoteNotFoundException(id));
        mapper.updateEntityFromDto(note, req);
        Note saved = repository.save(note);
        return mapper.toDto(saved);
    }
	
    @Override
    public NoteResponse changeStatus(Long id, NoteStatus status) {
        Note note = repository.findById(id).orElseThrow(() -> new NoteNotFoundException(id));
        note.setStatus(status);
        Note saved = repository.save(note);
        return mapper.toDto(saved);
    }

    @Override
    public NoteResponse markDone(Long id) {
        return changeStatus(id, NoteStatus.DONE);
    }

    @Override
    public NoteResponse markTrash(Long id) {
        return changeStatus(id, NoteStatus.TRASH);
    }

    @Override
    public void deleteDefinitely(Long id) {
        if (!repository.existsById(id)) throw new NoteNotFoundException(id);
        repository.deleteById(id);
    }
}
