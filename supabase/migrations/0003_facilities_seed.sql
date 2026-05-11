-- ============================================================================
-- 0003_facilities_seed.sql
-- Agrega columnas bookable/access_info + inserta las 14 instalaciones reales
-- de ITSON Navojoa (12 sur + 2 centro).
-- ============================================================================

alter table facilities add column bookable boolean not null default true;
alter table facilities add column access_info text;

insert into facilities (name, campus, sport, capacity, slot_minutes, opens_at, closes_at, bookable, access_info) values
  ('Campo de Béisbol 1',   'sur',    'beisbol',    18, 90, '08:00', '18:00', true,  null),
  ('Campo de Béisbol 2',   'sur',    'beisbol',    18, 90, '08:00', '18:00', true,  null),
  ('Cancha de Fútbol 5',   'sur',    'futbol',     10, 60, '08:00', '18:00', true,  null),
  ('Cancha de Fútbol 7',   'sur',    'futbol',     14, 60, '08:00', '18:00', true,  null),
  ('Cancha de Tenis 1',    'sur',    'tenis',       4, 60, '08:00', '18:00', true,  null),
  ('Cancha de Tenis 2',    'sur',    'tenis',       4, 60, '08:00', '18:00', true,  null),
  ('Voleibol playero 1',   'sur',    'voleibol',    8, 60, '08:00', '18:00', true,  null),
  ('Voleibol playero 2',   'sur',    'voleibol',    8, 60, '08:00', '18:00', true,  null),
  ('Mesa de Ping pong 1',  'sur',    'ping_pong',   4, 30, '08:00', '18:00', true,  null),
  ('Mesa de Ping pong 2',  'sur',    'ping_pong',   4, 30, '08:00', '18:00', true,  null),
  ('Cancha de Basketball', 'sur',    'basquetbol', 10, 60, '08:00', '18:00', true,  null),
  ('Piscina olímpica',     'sur',    'natacion',   30, 60, '08:00', '18:00', false, 'Acceso por clases pagadas — no se aparta por SIDEP'),
  ('Cancha de Basketball', 'centro', 'basquetbol', 10, 60, '08:00', '18:00', true,  null),
  ('Gimnasio',             'centro', 'gimnasio',   40, 60, '08:00', '18:00', false, 'Acceso por subscripción mensual — no se aparta por SIDEP');
