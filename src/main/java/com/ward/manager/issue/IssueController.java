package com.ward.manager.issue;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController // 1. Tells Spring this class is a Controller that returns JSON
@RequestMapping("/api/issues") // 2. All URLs in this class will start with /api/issues
public class IssueController {

    @Autowired // 3. Asks Spring to give us an instance of our IssueRepository
    private IssueRepository issueRepository;

    // 4. --- Endpoint for GET /api/issues (Read all issues) ---
    @GetMapping
    public List<Issue> getAllIssues() {
        // 5. Use the repository's magic "findAll" method
        return issueRepository.findAll();
    }

    // 6. --- Endpoint for POST /api/issues (Create a new issue) ---
    @PostMapping
    public Issue createIssue(@RequestBody Issue newIssue) { // 7. Takes incoming JSON and turns it into an Issue object

        // 8. Set server-side data
        newIssue.setStatus("reported"); // Set default status
        newIssue.setReportedOn(LocalDateTime.now()); // Set the current time

        // 9. Use the repository's magic "save" method and return the saved issue
        return issueRepository.save(newIssue);
    }
}