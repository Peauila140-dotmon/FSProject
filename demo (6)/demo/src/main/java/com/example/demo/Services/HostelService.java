package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.Modal.Hostel;
import com.example.demo.Repository.HostelRepository;

@Service
public class HostelService {

    private final HostelRepository hostelRepo;

    public HostelService(HostelRepository hostelRepo) {
        this.hostelRepo = hostelRepo;
    }

    public List<Hostel> getAllHostel() {
        return hostelRepo.findAll();
    }

    public Optional<Hostel> getHostelById(Long id) {
        return hostelRepo.findById(id);
    }

    public Hostel addHostel(Hostel hostel) {
        return hostelRepo.save(hostel); 
    }

    public Optional<Hostel> updateHostel(Long id, Hostel newData) {
        return hostelRepo.findById(id).map(existing -> {
            existing.setBlock(newData.getBlock());
            existing.setRoomcapacity(newData.getRoomcapacity());
            existing.setRoomtype(newData.getRoomtype());
            return hostelRepo.save(existing);
        });
    }

    public boolean deleteHostel(Long id) {
        if (!hostelRepo.existsById(id)) {
            return false;
        }
        hostelRepo.deleteById(id);
        return true;
    }
}
