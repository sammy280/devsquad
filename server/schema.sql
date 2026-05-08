-- DevSquad Database Schema
-- Run: psql -U postgres -d devsquad -f schema.sql

CREATE DATABASE IF NOT EXISTS devsquad;

\c devsquad;

-- Team members
CREATE TABLE IF NOT EXISTS team_members (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  role VARCHAR(100) NOT NULL,
  bio TEXT,
  email VARCHAR(150),
  avatar_initials VARCHAR(5),
  github_url VARCHAR(255),
  linkedin_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Skills per team member
CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  member_id INTEGER REFERENCES team_members(id) ON DELETE CASCADE,
  skill_name VARCHAR(80) NOT NULL
);

-- Services offered
CREATE TABLE IF NOT EXISTS services (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT,
  icon VARCHAR(50),
  sort_order INTEGER DEFAULT 0
);

-- Portfolio projects
CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  category VARCHAR(80),
  thumbnail_color VARCHAR(20) DEFAULT 'green',
  tech_stack TEXT[], -- array of tech tags
  live_url VARCHAR(255),
  github_url VARCHAR(255),
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Testimonials
CREATE TABLE IF NOT EXISTS testimonials (
  id SERIAL PRIMARY KEY,
  author_name VARCHAR(100) NOT NULL,
  author_role VARCHAR(150),
  content TEXT NOT NULL,
  avatar_initials VARCHAR(5),
  rating INTEGER DEFAULT 5,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Contact form submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  subject VARCHAR(200),
  message TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'new', -- new | read | replied
  created_at TIMESTAMP DEFAULT NOW()
);

-- ─── Seed Data ───────────────────────────────────────────────────────────────

INSERT INTO team_members (name, role, bio, email, avatar_initials, github_url, linkedin_url) VALUES
(
  'Uwase Samantha',
  'Frontend Specialist',
  'Samantha is a detail-obsessed frontend developer with a designer''s eye. She transforms ideas into responsive, pixel-perfect interfaces that users love to interact with. Her work spans from sleek landing pages to complex web app UIs — always clean, always accessible.',
  'samantha@devsquad.rw',
  'US',
  'https://github.com/uwasesamantha',
  'https://linkedin.com/in/uwasesamantha'
),
(
  'Shema Derrick',
  'Backend Specialist',
  'Derrick architects the systems that keep everything running. He designs robust APIs, manages databases, and ensures every app is secure, scalable, and fast. From authentication flows to data pipelines, he handles the complexity so products just work — reliably.',
  'derrick@devsquad.rw',
  'SD',
  'https://github.com/shemaderrick',
  'https://linkedin.com/in/shemaderrick'
);

INSERT INTO skills (member_id, skill_name) VALUES
(1, 'React'), (1, 'HTML / CSS'), (1, 'JavaScript'), (1, 'UI Design'), (1, 'Figma'), (1, 'Tailwind CSS'),
(2, 'Node.js'), (2, 'Python'), (2, 'PostgreSQL'), (2, 'REST APIs'), (2, 'MongoDB'), (2, 'Cloud / DevOps');

INSERT INTO services (title, description, icon, sort_order) VALUES
('Web Development',   'Custom websites and web apps built with modern frameworks, optimised for performance and SEO.', '🌐', 1),
('App Development',   'Cross-platform mobile applications for iOS and Android with smooth, native-feeling experiences.', '📱', 2),
('UI / UX Design',    'Wireframes, prototypes, and full design systems — interfaces that look great and convert.', '🎨', 3),
('API & Backend',     'Scalable server-side architecture, REST APIs, databases, and integrations with third-party services.', '🔌', 4),
('Tutoring',          '1-on-1 and group sessions covering web development, programming fundamentals, and computer science.', '📚', 5),
('Maintenance',       'Ongoing support, bug fixes, security updates, and feature additions for existing projects.', '🛠️', 6);

INSERT INTO projects (title, description, category, thumbnail_color, tech_stack, featured) VALUES
('ShopEase Platform',    'A full-stack e-commerce solution with inventory management, payments, and a custom admin dashboard.', 'E-commerce',    'green',  ARRAY['React','Node.js','PostgreSQL'], TRUE),
('Analytics Hub',         'A real-time business analytics dashboard with dynamic charts, role-based access, and data exports.',  'SaaS Dashboard','blue',   ARRAY['Vue.js','Python','MongoDB'],    TRUE),
('LearnSpace LMS',        'A learning management system for schools — course creation, student tracking, and live quiz features.',  'EdTech',        'amber',  ARRAY['React','Firebase','Tailwind'],  TRUE),
('ClinicBook App',        'A mobile appointment booking app for a local clinic with SMS reminders and doctor availability.',       'Healthcare',    'purple', ARRAY['React Native','Node.js','SMS API'], FALSE),
('QuickBite Ordering',   'Online ordering system for a restaurant chain with real-time tracking and kitchen display integration.','Food & Delivery','coral', ARRAY['Next.js','Stripe','WebSockets'], FALSE),
('Tutor Portfolio Site', 'A clean personal site for an independent tutor with booking, testimonials, and a resource blog.',        'Personal Brand','teal',  ARRAY['HTML/CSS','JavaScript','Figma'],  FALSE);

INSERT INTO testimonials (author_name, author_role, content, avatar_initials, rating) VALUES
('Amina M.',      'Founder, EduStart Rwanda',  'DevSquad delivered our platform in record time. The attention to detail and communication throughout was exceptional — they felt like part of our team.', 'AM', 5),
('Jean-Paul K.', 'CTO, NexaLogix',             'Derrick built our entire backend from scratch — clean, documented code that our in-house team could actually maintain. Huge relief.',                     'JK', 5),
('Grace N.',     'Marketing Director, BrandHouse', 'Samantha redesigned our entire website UI and the results were immediate — bounce rate dropped and client enquiries went up. Incredible work.',     'GN', 5);
