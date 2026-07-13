-- Ejecutar dentro de la base citacontrol_db si ya habías creado la tabla pacientes antes.
-- Si tienes datos de prueba inválidos, elimínalos o corrígelos antes de ejecutar esta migración.

ALTER TABLE pacientes DROP CONSTRAINT IF EXISTS pacientes_nombre_check;
ALTER TABLE pacientes DROP CONSTRAINT IF EXISTS pacientes_dni_check;
ALTER TABLE pacientes DROP CONSTRAINT IF EXISTS pacientes_telefono_check;
ALTER TABLE pacientes DROP CONSTRAINT IF EXISTS pacientes_correo_check;
ALTER TABLE pacientes DROP CONSTRAINT IF EXISTS pacientes_telefono_emergencia_check;
ALTER TABLE pacientes DROP CONSTRAINT IF EXISTS pacientes_hora_check;

ALTER TABLE pacientes ALTER COLUMN nombre TYPE VARCHAR(60);
ALTER TABLE pacientes ALTER COLUMN dni TYPE CHAR(8);
ALTER TABLE pacientes ALTER COLUMN telefono TYPE CHAR(9);
ALTER TABLE pacientes ALTER COLUMN correo TYPE VARCHAR(80);
ALTER TABLE pacientes ALTER COLUMN alergias TYPE VARCHAR(80);
ALTER TABLE pacientes ALTER COLUMN antecedentes TYPE VARCHAR(120);
ALTER TABLE pacientes ALTER COLUMN contacto_emergencia TYPE VARCHAR(60);
ALTER TABLE pacientes ALTER COLUMN telefono_emergencia TYPE CHAR(9);
ALTER TABLE pacientes ALTER COLUMN observaciones TYPE VARCHAR(300);

ALTER TABLE pacientes ADD CONSTRAINT pacientes_nombre_check CHECK (nombre ~ '^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]{2,60}$');
ALTER TABLE pacientes ADD CONSTRAINT pacientes_dni_check CHECK (dni ~ '^[0-9]{8}$');
ALTER TABLE pacientes ADD CONSTRAINT pacientes_telefono_check CHECK (telefono ~ '^9[0-9]{8}$');
ALTER TABLE pacientes ADD CONSTRAINT pacientes_correo_check CHECK (correo ~ '^[a-z0-9._-]{5,70}@gmail\.com$');
ALTER TABLE pacientes ADD CONSTRAINT pacientes_telefono_emergencia_check CHECK (telefono_emergencia IS NULL OR telefono_emergencia ~ '^9[0-9]{8}$');
ALTER TABLE pacientes ADD CONSTRAINT pacientes_hora_check CHECK (hora >= TIME '07:00' AND hora <= TIME '20:00');

CREATE UNIQUE INDEX IF NOT EXISTS uq_pacientes_medico_fecha_hora
ON pacientes (medico, fecha, hora)
WHERE estado <> 'Cancelada';
