package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/newsletter")
@CrossOrigin(origins = "*") // Libera o acesso para o html
public class NewsletterController {

    @Autowired
    private AssinanteRepository repository;

    @PostMapping
    public Assinante salvar(@RequestBody Assinante novoAssinante) {
        return repository.save(novoAssinante);
    }
}