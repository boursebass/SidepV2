-- ============================================================================
-- 0002_add_ping_pong_sport.sql
-- ITSON Navojoa tiene 2 mesas de ping pong. Agregamos el valor al enum sport.
-- ============================================================================

alter type sport add value if not exists 'ping_pong';
