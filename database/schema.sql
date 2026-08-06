-- Users
CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  college VARCHAR(255),
  department VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Companies
CREATE TABLE companies (
  company_id INT AUTO_INCREMENT PRIMARY KEY,
  company_name VARCHAR(255) NOT NULL,
  logo VARCHAR(255)
);

-- Aptitude Questions
CREATE TABLE aptitude_questions (
  question_id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT,
  question TEXT NOT NULL,
  option1 VARCHAR(255) NOT NULL,
  option2 VARCHAR(255) NOT NULL,
  option3 VARCHAR(255) NOT NULL,
  option4 VARCHAR(255) NOT NULL,
  correct_answer VARCHAR(255) NOT NULL,
  set_no INT DEFAULT 1,
  FOREIGN KEY (company_id) REFERENCES companies(company_id)
);

-- Coding Questions
CREATE TABLE coding_questions (
  coding_id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT,
  question TEXT NOT NULL,
  difficulty VARCHAR(100),
  sample_input TEXT,
  sample_output TEXT,
  FOREIGN KEY (company_id) REFERENCES companies(company_id)
);

-- Communication Questions
CREATE TABLE communication_questions (
  question_id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT,
  question TEXT NOT NULL,
  type VARCHAR(100),
  FOREIGN KEY (company_id) REFERENCES companies(company_id)
);

-- HR Questions
CREATE TABLE hr_questions (
  question_id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT,
  question TEXT NOT NULL,
  FOREIGN KEY (company_id) REFERENCES companies(company_id)
);

-- User Aptitude Answers
CREATE TABLE user_aptitude_answers (
  answer_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  question_id INT,
  selected_option VARCHAR(255),
  marks INT,
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (question_id) REFERENCES aptitude_questions(question_id)
);

-- Coding Submission
CREATE TABLE coding_submissions (
  submission_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  question_id INT,
  language VARCHAR(100),
  code LONGTEXT,
  score INT,
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (question_id) REFERENCES coding_questions(coding_id)
);

-- Communication Recordings
CREATE TABLE communication_recordings (
  recording_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  question_id INT,
  audio_path VARCHAR(255),
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (question_id) REFERENCES communication_questions(question_id)
);

-- HR Answers
CREATE TABLE hr_answers (
  answer_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  question_id INT,
  answer TEXT,
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (question_id) REFERENCES hr_questions(question_id)
);

-- Results
CREATE TABLE results (
  result_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  company_id INT,
  aptitude_score INT DEFAULT 0,
  coding_score INT DEFAULT 0,
  communication_score INT DEFAULT 0,
  hr_score INT DEFAULT 0,
  overall_score INT DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (company_id) REFERENCES companies(company_id)
);
