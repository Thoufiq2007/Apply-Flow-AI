# Database schema

Source of truth: `database/schema.sql` (MySQL 8, InnoDB, utf8mb4). Hibernate runs with `ddl-auto=none`.

Tables: roles, users, user_roles, refresh_tokens, password_reset_tokens, candidate_profiles, resumes, resume_analysis, resume_skills, companies, jobs, job_bookmarks, job_applications, application_history, cover_letters, interview_sessions, interview_questions, interview_answers, notifications, user_preferences, automation_settings, activity_logs.

Relationships: users 1-N resumes, applications, cover_letters, interview_sessions, notifications; users 1-1 candidate_profiles, user_preferences, automation_settings; users N-N roles; companies 1-N jobs; job_applications 1-N application_history; interview_sessions 1-N interview_questions 1-1 interview_answers; resumes 1-N resume_analysis, resume_skills.

Unique constraints: users.email, roles.name, companies.name, (user_id, job_id) on bookmarks, (resume_id, skill_name). Foreign keys cascade on user deletion. Only auth-related tables have JPA entities in Stage 1.
