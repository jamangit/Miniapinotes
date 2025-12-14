package com.miniapinotes.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.miniapinotes.dto.NoteRequest;
import com.miniapinotes.dto.NoteResponse;
import com.miniapinotes.model.NoteStatus;
import com.miniapinotes.service.NoteService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class NoteController {
	
	private final NoteService service;
	
	@PostMapping("/empty")
    public ResponseEntity<NoteResponse> createEmpty() {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createEmpty());
    }

	@PostMapping
    public ResponseEntity<NoteResponse> create(@RequestBody NoteRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }
	
	@GetMapping
    public ResponseEntity<List<NoteResponse>> getAll(@RequestParam(required = false) NoteStatus status) {
        if (status == null) {
            return ResponseEntity.ok(service.getAll());
        }
        return ResponseEntity.ok(service.getByStatus(status));
    }
	
	@GetMapping("/{id}")
    public ResponseEntity<NoteResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getById(id));
    }
	
	@PutMapping("/{id}")
    public ResponseEntity<NoteResponse> update(@PathVariable Long id, @RequestBody NoteRequest request) {
        return ResponseEntity.ok(service.update(id, request));
    }

	@PatchMapping("/{id}/status")
    public ResponseEntity<NoteResponse> changeStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        NoteStatus ns = NoteStatus.valueOf(status.toUpperCase());
        return ResponseEntity.ok(service.changeStatus(id, ns));
    }

	@PatchMapping("/{id}/done")
    public ResponseEntity<NoteResponse> markDone(@PathVariable Long id) {
        return ResponseEntity.ok(service.markDone(id));
    }

	@PatchMapping("/{id}/trash")
	public ResponseEntity<NoteResponse> markTrash(@PathVariable Long id) {
		return ResponseEntity.ok(service.markTrash(id));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> delete(@PathVariable Long id) {
		service.deleteDefinitely(id);
		return ResponseEntity.noContent().build();
	}
    
}
