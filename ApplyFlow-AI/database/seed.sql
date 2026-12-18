USE applyflow;
INSERT IGNORE INTO roles (name) VALUES ('ROLE_STUDENT'), ('ROLE_RECRUITER'), ('ROLE_ADMIN');

-- Demo user accounts are created by the backend on first start (DataSeeder, BCrypt-hashed),
-- controlled by SEED_DEMO_USERS=true.

INSERT IGNORE INTO companies (name, website, industry, location, description) VALUES
 ('Northwind Labs', 'https://example.com/northwind', 'Software', 'Hyderabad', 'Sample company for demo data.'),
 ('Brightpath Systems', 'https://example.com/brightpath', 'Fintech', 'Bengaluru', 'Sample company for demo data.'),
 ('Cedar Analytics', 'https://example.com/cedar', 'Data & AI', 'Pune', 'Sample company for demo data.');

INSERT INTO jobs (company_id, title, category, description, location, job_type, experience_min, experience_max, salary_min, salary_max, technologies, source)
SELECT c.id, j.title, j.category, j.description, j.location, j.job_type, j.emin, j.emax, j.smin, j.smax, j.tech, 'SEED'
FROM companies c JOIN (
  SELECT 'Northwind Labs' cn, 'Java Full Stack Developer' title, 'Java Full Stack Developer' category,
         'Build REST APIs with Spring Boot and React front ends.' description, 'Hyderabad' location, 'FULL_TIME' job_type,
         1.0 emin, 3.0 emax, 600000 smin, 1100000 smax, 'Java,Spring Boot,React,MySQL' tech
  UNION ALL SELECT 'Brightpath Systems','Backend Developer','Backend Developer',
         'Design and scale payment microservices.','Bengaluru','FULL_TIME',2.0,5.0,1200000,2000000,'Java,Spring Boot,Kafka,MySQL'
  UNION ALL SELECT 'Cedar Analytics','SDE Intern','SDE Intern',
         'Six-month internship on our data platform team.','Pune','INTERNSHIP',0.0,0.0,25000,40000,'Java,SQL,Git'
  UNION ALL SELECT 'Northwind Labs','Graduate Engineer Trainee','Graduate Engineer Trainee',
         'Structured training program for recent graduates.','Hyderabad','FULL_TIME',0.0,1.0,400000,600000,'Java,OOP,DSA'
  UNION ALL SELECT 'Brightpath Systems','Frontend Developer','Frontend Developer',
         'Own the customer dashboard UI.','Remote','FULL_TIME',1.0,4.0,800000,1500000,'JavaScript,React,CSS'
) j ON j.cn = c.name
WHERE NOT EXISTS (SELECT 1 FROM jobs x WHERE x.source = 'SEED');
