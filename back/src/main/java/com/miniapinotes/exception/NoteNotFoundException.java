package com.miniapinotes.exception;

@SuppressWarnings("serial")
public class NoteNotFoundException extends RuntimeException {
	
	public NoteNotFoundException(Long id) {
        super("Note introuvable : " + id);
    }

}
