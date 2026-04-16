CREATE DATABASE attendance_db;
GO

USE attendance_db;
GO

CREATE TABLE usuarios (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    departamento VARCHAR(80),
    activo BIT DEFAULT 1,
    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE asistencia (
    id INT IDENTITY(1,1) PRIMARY KEY,
    usuario_id INT NOT NULL,
    fecha DATE NOT NULL,
    hora_entrada TIME,
    retardo BIT DEFAULT 0,
    observacion VARCHAR(255),
    registrado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id) ON DELETE CASCADE,
    CONSTRAINT uq_usuario_fecha UNIQUE (usuario_id, fecha)
);

INSERT INTO usuarios (nombre, apellido, email, departamento) VALUES
('Ana',    'García',    'ana.garcia@empresa.com',    'Ventas'),
('Carlos', 'López',     'carlos.lopez@empresa.com',  'TI'),
('María',  'Hernández', 'maria.h@empresa.com',       'RRHH'),
('Pedro',  'Martínez',  'pedro.m@empresa.com',       'Ventas'),
('Lucía',  'Torres',    'lucia.t@empresa.com',       'Contabilidad');

INSERT INTO asistencia (usuario_id, fecha, hora_entrada, retardo) VALUES
(1, CAST(GETDATE() AS DATE), '08:05', 0),
(2, CAST(GETDATE() AS DATE), '09:20', 1),
(3, CAST(GETDATE() AS DATE), '07:58', 0),
(4, CAST(GETDATE() AS DATE), '10:15', 1),
(5, CAST(GETDATE() AS DATE), '08:00', 0);