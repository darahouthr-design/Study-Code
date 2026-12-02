-- Reference SQL Seed Data for Code Master Academy (PostgreSQL / Supabase)

INSERT INTO roles (name) VALUES ('guest'), ('student'), ('admin')
ON CONFLICT (name) DO NOTHING;

INSERT INTO course_categories (name, slug) VALUES
  ('HTML5', 'html5'),
  ('CSS3', 'css3'),
  ('JavaScript', 'javascript'),
  ('TypeScript', 'typescript'),
  ('Python', 'python'),
  ('PHP', 'php'),
  ('Java', 'java'),
  ('C', 'c'),
  ('C++', 'cpp'),
  ('C#', 'csharp'),
  ('React', 'react'),
  ('Node.js', 'nodejs'),
  ('SQL', 'sql'),
  ('MySQL', 'mysql'),
  ('MongoDB', 'mongodb'),
  ('Git & GitHub', 'git-github'),
  ('Web Development', 'web-development'),
  ('API Development', 'api-development'),
  ('Software Engineering', 'software-engineering'),
  ('Cybersecurity Fundamentals', 'cybersecurity-fundamentals')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO achievements (badge_key, title, description) VALUES
  ('first-lesson', 'First Commit', 'Completed your very first coding lesson.'),
  ('five-lessons', 'Momentum Builder', 'Completed 5 academy lessons.'),
  ('first-project', 'Workspace Architect', 'Created your first coding project.'),
  ('github-sync', 'Cloud Synchronizer', 'Synchronized a workspace project with GitHub.')
ON CONFLICT (badge_key) DO NOTHING;

INSERT INTO platform_settings (
  id,
  app_name,
  description,
  default_theme,
  allow_registration,
  enable_github_sync,
  enable_notifications
) VALUES (
  'global',
  'Code Master Academy',
  'Online coding education and VS Code-inspired development platform.',
  'dark',
  TRUE,
  TRUE,
  TRUE
) ON CONFLICT (id) DO NOTHING;
