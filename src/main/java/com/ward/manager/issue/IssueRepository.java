package com.ward.manager.issue;

import org.springframework.data.jpa.repository.JpaRepository; // 1. We will import this

public interface IssueRepository extends JpaRepository<Issue, Long> { // 2. Add this part
    // 3. That's it. We leave this empty.
}