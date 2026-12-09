# Couture Culture — Testing

## Phase 4: Production Deployment

### Test A: Live Backend

| Test | Expected Result | Status |
|---|---|---|
| Root endpoint | Welcome response | Passed |
| Health endpoint | Successful health response | Passed |
| Brand endpoint | Ten fashion houses returned | Passed |
| Competition endpoint | Published competitions returned | Passed |

### Test B: Public Frontend

| Test | Expected Result | Status |
|---|---|---|
| Homepage | Content and imagery displayed | Passed |
| Brand directory | Ten fashion houses displayed | Passed |
| Brand history | Individual history page loads | Passed |
| Brand imagery | Historical and contemporary images displayed | Passed |
| Competition directory | Published competitions displayed | Passed |
| Competition details | Images and percentages displayed | Passed |
| Voting privacy | Vote counts and voter identities hidden | Passed |
| Soundtrack | Music plays after browser interaction | Passed |
| React Router | Direct page refresh successful | Passed |

### Test C: Authentication

| Test | Expected Result | Status |
|---|---|---|
| User login | Authentication successful | Passed |
| Private dashboard | Dashboard loads | Passed |
| Challenge retrieval | Existing challenges displayed | Passed |
| Challenge management | Management page opens | Passed |
| Fashion entries | Existing entries displayed | Passed |
| Session persistence | Authentication survives refresh | Passed |
| Logout | Session successfully cleared | Passed |
| Protected routes | Guests redirected to login | Passed |

### Test D: Responsive Design

| Test | Expected Result | Status |
|---|---|---|
| Mobile homepage | Responsive layout displayed | Passed |
| Mobile navigation | Menu opens and closes | Passed |
| Competition layout | Usable on mobile devices | Passed |
| Music player | Controls remain accessible | Passed |

## Phase 3 — Frontend Verification

### Competition Integration

- Successfully seeded eleven additional fashion competitions.
- Associated twenty-two local competition photographs with the new entries.
- Preserved existing challenges, users, and development votes.
- Verified competition filtering by fashion classification, category, and fashion house.
- Verified owner-based dashboard access and published entry protections.
- Verified responsive competition layouts.

### Verification Results

| Testing Area | Result |
|---|---|
| Backend Postman Tests | 60/60 passed |
| Public Competition Checks | 13/14 passed |
| Filtering and Responsiveness | 7/7 passed |
| Atelier Verification | 5/5 passed |
| Competition Seed Script | Passed |

## Phase 2 — Backend Development

Commits 9–22

## Testing Results Summary thus Far

| Phase | Numbered Tests | Passed |
| --- | --- | --- |
| Phase 1 — Foundation and Authentication | 16 | 16 |
| Phase 2 — Backend Development | 44 | 44 |
| Total | 60 | 60 |

### Challenge CRUD and Authorization

| Test | Description | Expected | Result |
| --- | --- | --- | --- |
| 17 | Create Womenswear challenge | 201 Created | Passed |
| 18 | Create Menswear challenge | 201 Created | Passed |
| 19 | Create Unisex challenge | 201 Created | Passed |
| 20 | Create All Fashion challenge | 201 Created | Passed |
| 21 | Retrieve User A challenges | 200 OK | Passed |
| 22 | Retrieve User B challenges | 200 OK | Passed |
| 23 | Retrieve individual challenge | 200 OK | Passed |
| 24 | Filter challenges by Menswear | 200 OK | Passed |
| 25 | Invalid fashion classification | 400 Bad Request | Passed |
| 26 | Update challenge details | 200 OK | Passed |
| 27 | Invalid classification update | 400 Bad Request | Passed |
| 28 | Protected field update rejection | 400 Bad Request | Passed |
| 29 | Create temporary challenge | 201 Created | Passed |
| 30 | Update temporary classification | 200 OK | Passed |
| 31 | Delete temporary challenge | 200 OK | Passed |
| 32 | Retrieve deleted challenge | 404 Not Found | Passed |
| 33 | Unauthorized challenge retrieval | 403 Forbidden | Passed |
| 34 | Unauthorized challenge update | 403 Forbidden | Passed |
| 35 | Unauthorized challenge deletion | 403 Forbidden | Passed |
| 36 | Unauthenticated challenge request | 401 Unauthorized | Passed |

### FashionEntry CRUD and Authorization

| Test | Description | Expected | Result |
| --- | --- | --- | --- |
| 37 | Create Chanel fashion entry | 201 Created | Passed |
| 38 | Retrieve nested fashion entries | 200 OK | Passed |
| 39 | Incompatible fashion classification | 400 Bad Request | Passed |
| 40 | Update Chanel fashion entry | 200 OK | Passed |
| 41 | Delete temporary fashion entry | 200 OK | Passed |
| 42 | Retrieve individual fashion entry | 200 OK | Passed |
| 43 | Unauthorized fashion entry update | 403 Forbidden | Passed |
| 44 | Incompatible classification update | 400 Bad Request | Passed |

### Public Competitions and Voting

| Test | Description | Expected | Result |
| --- | --- | --- | --- |
| 45 | Publish insufficient entries | 400 Bad Request | Passed |
| 46 | Publish eligible competition | 200 OK | Passed |
| 47 | Public competition filtering | 200 OK | Passed |
| 48 | User A votes for Chanel | 201 Created | Passed |
| 49 | Duplicate vote prevention | 409 Conflict | Passed |
| 50 | User B votes for Dior | 201 Created | Passed |
| 51 | Public percentage-only results | 200 OK | Passed |
| 52 | Configurable vote count visibility | 200 OK | Passed |

### Fashion House History

| Test | Description | Expected | Result |
| --- | --- | --- | --- |
| 53 | Retrieve ten fashion houses | 200 OK | Passed |
| 54 | Retrieve Chanel history | 200 OK | Passed |
| 55 | Combined fashion house filtering | 200 OK | Passed |

### Final Backend Integration

| Test | Description | Expected | Result |
| --- | --- | --- | --- |
| 56 | Public competition details and privacy | 200 OK | Passed |
| 57 | Unauthenticated voting | 401 Unauthorized | Passed |
| 58 | Unauthorized competition closing | 403 Forbidden | Passed |
| 59 | Owner challenge retrieval and vote privacy | 200 OK | Passed |
| 60 | Invalid fashion house validation | 400 Bad Request | Passed |

Phase 2 result: 44 of 44 numbered Postman tests passed.
