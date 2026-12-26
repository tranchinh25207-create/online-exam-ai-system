INSERT INTO users (code, full_name, role, status) VALUES
  ('ADM01', 'Quản trị hệ thống', 'admin', 'active'),
  ('GV01', 'Nguyễn Văn Minh', 'teacher', 'active'),
  ('GV02', 'Trần Thu Hà', 'teacher', 'inactive'),
  ('SV202601', 'Lê Hoàng Nam', 'student', 'active');

INSERT INTO subjects (code, name, credits) VALUES
  ('INT2204', 'Các nguyên lý mạng máy tính', 3),
  ('CSDL301', 'Cơ sở dữ liệu', 3);

INSERT INTO assignments (lecturer_code, subject_code) VALUES
  ('GV01', 'INT2204');
