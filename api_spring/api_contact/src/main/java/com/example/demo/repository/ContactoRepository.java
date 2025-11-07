package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.model.Contacto;

public interface ContactoRepository extends JpaRepository<Contacto, Long> {

}
