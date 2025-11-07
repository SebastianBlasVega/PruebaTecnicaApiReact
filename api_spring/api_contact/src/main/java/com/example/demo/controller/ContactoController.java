package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Contacto;
import com.example.demo.service.ContactoService;



@RestController
@RequestMapping("/contacto")
@CrossOrigin(origins= "http://localhost:5173/")

public class ContactoController {
@Autowired
private ContactoService contactoService;

@GetMapping
public List<Contacto> listar(){
	return contactoService.getAllContactos();
}

@PostMapping
public Contacto crear(@RequestBody Contacto contacto) {
	return contactoService.createContacto(contacto);
}
@GetMapping("/{id}")
public Contacto buscar(@PathVariable Long id) {
	return contactoService.getContactoId(id);
}

@DeleteMapping("/{id}")
public void borrar(@PathVariable Long id) {
	contactoService.deleteContacto(id);
}

@PutMapping("/{id}")
public Contacto editar(@PathVariable Long id,@RequestBody Contacto contacto) {
	return contactoService.updateContacto(id, contacto);
}
}
