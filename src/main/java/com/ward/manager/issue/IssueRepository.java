package com.ward.manager.issue;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List; // 1. We will import this

public interface IssueRepository extends JpaRepository<Issue, Long> {

    // 2. Add this one magic line:
    List<Issue> findByCategory(String category);

}