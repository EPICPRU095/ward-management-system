package com.ward.manager.issue;

import jakarta.persistence.*; // We will import this
import java.time.LocalDateTime; // And this

@Entity // 1. Tells Spring: "This class is a database table."
@Table(name = "issues") // 2. Tells Spring: "The table's name in MySQL should be 'issues'."
public class Issue {

    @Id // 3. Marks this field as the Primary Key (a unique ID for each row)
    @GeneratedValue(strategy = GenerationType.IDENTITY) // 4. Lets MySQL auto-generate the ID for us
    private Long id;

    private String title;

    @Column(columnDefinition = "TEXT") // 5. Allows for a very long text description
    private String description;

    private String category; // e.g., "lighting", "waste", "road"
    private String status;   // e.g., "reported", "in_progress", "resolved"
    private String location; // e.g., "123 Main St"
    private LocalDateTime reportedOn; // 6. A timestamp for when it was created

    // 7. --- IMPORTANT ---
    // You MUST create getters, setters, and an empty constructor.
    // We will do this in the next steps.

    // Constructor

    public Issue() {
    }

    public Long getId() {
        return id;
    }

    //getter

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public String getCategory() {
        return category;
    }

    public String getStatus() {
        return status;
    }

    public String getLocation() {
        return location;
    }

    public LocalDateTime getReportedOn() {
        return reportedOn;
    }

    //setter


    public void setId(Long id) {
        this.id = id;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public void setReportedOn(LocalDateTime reportedOn) {
        this.reportedOn = reportedOn;
    }
}