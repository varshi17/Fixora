package com.fixora.triage.service;

import com.fixora.triage.dto.IssueTriageRequest;
import com.fixora.triage.dto.IssueTriageResult;

public interface IssueTriageService {
    IssueTriageResult analyze(IssueTriageRequest request);
}
