package com.example.demo.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Modal.Hostel;
import com.example.demo.Services.HostelService;

@RestController
@RequestMapping("/api")
public class HostelController {

    private final HostelService hostelservice;

    public HostelController(HostelService hostelservice) {
        this.hostelservice = hostelservice;
    }

    @GetMapping("/hostel")
    public ResponseEntity<List<Hostel>> getAllHostel() {
        return ResponseEntity.ok(hostelservice.getAllHostel());
    }

    @GetMapping("/hostel/{roomNo}")
    public ResponseEntity<Hostel> getHostelById(@PathVariable Long roomNo) {
        return hostelservice.getHostelById(roomNo)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/hostel")
    public ResponseEntity<Hostel> addHostel(@RequestBody Hostel hostel) {
        return ResponseEntity.status(HttpStatus.CREATED).body(hostelservice.addHostel(hostel));
    }

    @PutMapping("/hostel/{roomNo}")
    public ResponseEntity<Hostel> updateHostel(@PathVariable Long roomNo, @RequestBody Hostel hostel) {
        return hostelservice.updateHostel(roomNo, hostel)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/hostel/{roomNo}")
    public ResponseEntity<String> deleteHostel(@PathVariable Long roomNo) {
        if (hostelservice.deleteHostel(roomNo)) {
            return ResponseEntity.ok("Hostel deleted");
        }
        return ResponseEntity.notFound().build();
    } 
}
