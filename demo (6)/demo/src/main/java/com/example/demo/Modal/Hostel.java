package com.example.demo.Modal;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "hostel")
public class Hostel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long roomNo;

    private String block;
    private Long roomcapacity;
    private Long roomtype;

    public Hostel() {
    }

    public Hostel(Long roomNo, String block, Long roomcapacity, Long roomtype) {
        this.roomNo = roomNo;
        this.block = block;
        this.roomcapacity = roomcapacity;
        this.roomtype = roomtype;
    }

    public Long getRoomNo() {
        return roomNo;
    }

    public void setRoomNo(Long roomNo) {
        this.roomNo = roomNo;
    }

    public String getBlock() {
        return block;
    }

    public void setBlock(String block) {
        this.block = block;
    }

    public Long getRoomcapacity() {
        return roomcapacity;
    }

    public void setRoomcapacity(Long roomcapacity) {
        this.roomcapacity = roomcapacity;
    }

    public Long getRoomtype() {
        return roomtype;
    }

    public void setRoomtype(Long roomtype) {
        this.roomtype = roomtype;
    }

    @Override
    public String toString() {
        return "Hostel [roomNo=" + roomNo + ", block=" + block + ", roomcapacity=" + roomcapacity
                + ", roomtype=" + roomtype + "]";
    }
}
