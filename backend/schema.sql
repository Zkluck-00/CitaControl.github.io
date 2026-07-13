CREATE DATABASE citacontrol_db;

-- Después de crear la base de datos, conectarse a ella:
-- \c citacontrol_db

CREATE TABLE IF NOT EXISTS pacientes (
    id SERIAL PRIMARY KEY,

    -- ======================
    -- DATOS PERSONALES
    -- ======================
    nombre VARCHAR(60) NOT NULL,
    dni CHAR(8) UNIQUE NOT NULL,
    edad INT NOT NULL CHECK (edad >= 0 AND edad <= 120),
    genero VARCHAR(10) NOT NULL,

    telefono CHAR(9) NOT NULL CHECK (telefono ~ '^9[0-9]{8}$'),
    correo VARCHAR(80) NOT NULL CHECK (correo ~ '^[a-z0-9._-]{5,70}@gmail\.com$'),

    -- ======================
    -- INFORMACIÓN MÉDICA
    -- ======================
    tipo_sangre VARCHAR(5) NOT NULL,
    seguro_medico VARCHAR(20) NOT NULL,
    prioridad VARCHAR(20) NOT NULL,
    estado VARCHAR(20) NOT NULL DEFAULT 'Pendiente',

    alergias VARCHAR(80),
    antecedentes VARCHAR(120),

    -- ======================
    -- CITA MÉDICA
    -- ======================
    especialidad VARCHAR(50) NOT NULL,
    medico VARCHAR(80) NOT NULL,

    fecha DATE NOT NULL,
    hora TIME NOT NULL,

    -- ======================
    -- CONTACTO EMERGENCIA
    -- ======================
    contacto_emergencia VARCHAR(60),
    telefono_emergencia CHAR(9),

    -- ======================
    -- MOTIVO
    -- ======================
    observaciones VARCHAR(300),

    -- ======================
    -- VALIDACIONES EXTRA
    -- ======================
    CHECK (nombre ~ '^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]{2,60}$'),
    CHECK (dni ~ '^[0-9]{8}$'),
    CHECK (telefono ~ '^9[0-9]{8}$'),
    CHECK (telefono_emergencia IS NULL OR telefono_emergencia ~ '^9[0-9]{8}$'),
    CHECK (LENGTH(alergias) <= 80),
    CHECK (LENGTH(antecedentes) <= 120),
    CHECK (LENGTH(observaciones) <= 300),
    CHECK (hora >= TIME '07:00' AND hora <= TIME '20:00')
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_pacientes_medico_fecha_hora
ON pacientes (medico, fecha, hora)
WHERE estado <> 'Cancelada';

CREATE INDEX IF NOT EXISTS idx_pacientes_fecha ON pacientes(fecha);
CREATE INDEX IF NOT EXISTS idx_pacientes_estado ON pacientes(estado);
CREATE INDEX IF NOT EXISTS idx_pacientes_especialidad ON pacientes(especialidad);
