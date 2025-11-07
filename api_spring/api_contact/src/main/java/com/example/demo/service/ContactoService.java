package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.Contacto;
import com.example.demo.repository.ContactoRepository;

@Service
public class ContactoService {
	@Autowired
	private ContactoRepository contactoRepository;
	
	public List<Contacto> getAllContactos(){
		return contactoRepository.findAll();
	}
	public Contacto createContacto(Contacto contacto) {
		return contactoRepository.save(contacto);
	}
	
	public Contacto getContactoId(Long id) {
		return contactoRepository.findById(id).orElse(null);
	}
	
	public void deleteContacto(Long id){
		contactoRepository.deleteById(id);
	}
	
	public Contacto updateContacto(Long id,Contacto contacto) {
		if(contactoRepository.existsById(id)) {
			contacto.setId(id);
			return contactoRepository.save(contacto);
		}
		return null;
	}
}
