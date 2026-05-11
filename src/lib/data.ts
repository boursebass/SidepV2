import type { Database } from '@/types/database';
import type { IconName } from '@/components/icons';

type Campus = Database['public']['Enums']['campus'];
type Sport = Database['public']['Enums']['sport'];
type BookingStatus = Database['public']['Enums']['booking_status'];

export type CampusInfo = {
  id: Campus;
  name: string;
  sub: string;
  count: number;
  hue: string;
  badge?: string;
  image?: string;
};

export const CAMPUSES: CampusInfo[] = [
  { id: 'sur',    name: 'Campus Sur',    sub: 'ITSON Navojoa', count: 12, hue: 'var(--itson-blue)', image: '/campus-sur.png' },
  { id: 'centro', name: 'Campus Centro', sub: 'ITSON Navojoa', count: 2,  hue: '#0F4FAB',           image: '/campus-centro.png' },
];

export type SportInfo = {
  id: Sport;
  name: string;
  icon: IconName;
};

export const SPORTS: SportInfo[] = [
  { id: 'futbol',     name: 'Fútbol',          icon: 'football' },
  { id: 'beisbol',    name: 'Béisbol',         icon: 'trophy' },
  { id: 'basquetbol', name: 'Basquetbol',      icon: 'basketball' },
  { id: 'voleibol',   name: 'Voleibol playa',  icon: 'volleyball' },
  { id: 'tenis',      name: 'Tenis',           icon: 'tennis' },
  { id: 'ping_pong',  name: 'Ping pong',       icon: 'pingPong' },
  { id: 'natacion',   name: 'Natación',        icon: 'swim' },
  { id: 'gimnasio',   name: 'Gimnasio',        icon: 'dumbbell' },
];

export type FacilityInfo = {
  id: string;
  name: string;
  campus: Campus;
  sport: Sport;
  surface: string;
  slotMinutes: number;
  opensAt: string;
  closesAt: string;
  capacity: number;
  surfaceColor: string;
  slotsToday: number;
  /**
   * `true` (default): la cancha se aparta vía SIDEP.
   * `false`: solo se presenta en el listado pero el acceso es por subscripción
   * mensual o clases pagadas (gimnasio centro, piscina olímpica sur).
   */
  bookable: boolean;
  /** Mensaje a mostrar cuando `bookable === false`. */
  accessInfo?: string;
  /** Path absoluto al asset en public/. Cards usan esta imagen como hero. */
  image?: string;
};

/**
 * Horario operativo unificado: 08:00 – 18:00 para todas las facilities.
 */
export const FACILITIES: FacilityInfo[] = [
  // ── Campus Sur (13 instalaciones) ─────────────────────────────────────────
  { id: 'fac-bbol-1',     name: 'Campo de Béisbol 1',         campus: 'sur',    sport: 'beisbol',    surface: 'Pasto natural',     slotMinutes: 90, opensAt: '08:00', closesAt: '18:00', capacity: 18, surfaceColor: '#2E7D3D', slotsToday: 4, bookable: true, image: '/courts/beisbol.png' },
  { id: 'fac-bbol-2',     name: 'Campo de Béisbol 2',         campus: 'sur',    sport: 'beisbol',    surface: 'Pasto natural',     slotMinutes: 90, opensAt: '08:00', closesAt: '18:00', capacity: 18, surfaceColor: '#2E7D3D', slotsToday: 5, bookable: true, image: '/courts/beisbol.png' },

  { id: 'fac-fut-5',      name: 'Cancha de Fútbol 5',         campus: 'sur',    sport: 'futbol',     surface: 'Sintético azul · cerrada con vidrio',   slotMinutes: 60, opensAt: '08:00', closesAt: '18:00', capacity: 10, surfaceColor: '#2A5BB8', slotsToday: 5, bookable: true, image: '/courts/futbol-5.png' },
  { id: 'fac-fut-7',      name: 'Cancha de Fútbol 7',         campus: 'sur',    sport: 'futbol',     surface: 'Pasto sintético',   slotMinutes: 60, opensAt: '08:00', closesAt: '18:00', capacity: 14, surfaceColor: '#2E7D3D', slotsToday: 4, bookable: true, image: '/courts/futbol-7.png' },

  { id: 'fac-tenis-1',    name: 'Cancha de Tenis 1',          campus: 'sur',    sport: 'tenis',      surface: 'Arcilla azul · líneas blancas',  slotMinutes: 60, opensAt: '08:00', closesAt: '18:00', capacity: 4,  surfaceColor: '#1B4F9E', slotsToday: 6, bookable: true, image: '/courts/tenis.png' },
  { id: 'fac-tenis-2',    name: 'Cancha de Tenis 2',          campus: 'sur',    sport: 'tenis',      surface: 'Arcilla azul · líneas blancas',  slotMinutes: 60, opensAt: '08:00', closesAt: '18:00', capacity: 4,  surfaceColor: '#1B4F9E', slotsToday: 3, bookable: true, image: '/courts/tenis.png' },

  { id: 'fac-vol-pl-1',   name: 'Voleibol playero 1',         campus: 'sur',    sport: 'voleibol',   surface: 'Arena',             slotMinutes: 60, opensAt: '08:00', closesAt: '18:00', capacity: 8,  surfaceColor: '#D9B36C', slotsToday: 4, bookable: true, image: '/courts/voleibol.png' },
  { id: 'fac-vol-pl-2',   name: 'Voleibol playero 2',         campus: 'sur',    sport: 'voleibol',   surface: 'Arena',             slotMinutes: 60, opensAt: '08:00', closesAt: '18:00', capacity: 8,  surfaceColor: '#D9B36C', slotsToday: 4, bookable: true, image: '/courts/voleibol.png' },

  { id: 'fac-pp-1',       name: 'Mesa de Ping pong 1',        campus: 'sur',    sport: 'ping_pong',  surface: 'Mesa estándar',     slotMinutes: 30, opensAt: '08:00', closesAt: '18:00', capacity: 4,  surfaceColor: '#0F4FAB', slotsToday: 8, bookable: true, image: '/courts/ping-pong.png' },
  { id: 'fac-pp-2',       name: 'Mesa de Ping pong 2',        campus: 'sur',    sport: 'ping_pong',  surface: 'Mesa estándar',     slotMinutes: 30, opensAt: '08:00', closesAt: '18:00', capacity: 4,  surfaceColor: '#0F4FAB', slotsToday: 7, bookable: true, image: '/courts/ping-pong.png' },

  { id: 'fac-sur-bball',  name: 'Cancha de Basketball',       campus: 'sur',    sport: 'basquetbol', surface: 'Concreto pulido',   slotMinutes: 60, opensAt: '08:00', closesAt: '18:00', capacity: 10, surfaceColor: '#A06A3D', slotsToday: 5, bookable: true, image: '/courts/basketball.png' },

  { id: 'fac-swim-1',     name: 'Piscina olímpica',           campus: 'sur',    sport: 'natacion',   surface: 'Agua climatizada',  slotMinutes: 60, opensAt: '08:00', closesAt: '18:00', capacity: 30, surfaceColor: '#1F6FA8', slotsToday: 0, bookable: false, accessInfo: 'Acceso por clases pagadas — no se aparta por SIDEP', image: '/courts/piscina.png' },

  // ── Campus Centro (2 instalaciones) ──────────────────────────────────────
  { id: 'fac-cent-bball', name: 'Cancha de Basketball',       campus: 'centro', sport: 'basquetbol', surface: 'Concreto pulido',   slotMinutes: 60, opensAt: '08:00', closesAt: '18:00', capacity: 10, surfaceColor: '#A06A3D', slotsToday: 5, bookable: true, image: '/courts/basketball.png' },
  { id: 'fac-cent-gym',   name: 'Gimnasio',                   campus: 'centro', sport: 'gimnasio',   surface: 'Equipamiento',      slotMinutes: 60, opensAt: '08:00', closesAt: '18:00', capacity: 40, surfaceColor: '#3A3A3A', slotsToday: 0, bookable: false, accessInfo: 'Acceso por subscripción mensual — no se aparta por SIDEP', image: '/courts/gimnasio.png' },
];

// Total: 15 instalaciones (13 sur + 2 centro).

export type SportCount = SportInfo & { n: number };
export function sportsForCampus(campus: Campus): SportCount[] {
  return SPORTS.map((s) => ({
    ...s,
    n: FACILITIES.filter((f) => f.campus === campus && f.sport === s.id).length,
  }));
}

export function facilitiesFor(campus: Campus, sport: Sport): FacilityInfo[] {
  return FACILITIES.filter((f) => f.campus === campus && f.sport === sport);
}

export function findFacility(id: string): FacilityInfo | undefined {
  return FACILITIES.find((f) => f.id === id);
}

export type DateChip = { iso: string; label: string; day: string; month: string };

const DAY_LABELS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTH_LABELS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export function dateStrip(from = new Date(), days = 7): DateChip[] {
  const out: DateChip[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(from);
    d.setDate(d.getDate() + i);
    const dayName = DAY_LABELS[d.getDay()] ?? '';
    const monthName = MONTH_LABELS[d.getMonth()] ?? '';
    out.push({
      iso: d.toISOString().slice(0, 10),
      label: i === 0 ? 'Hoy' : i === 1 ? 'Mañ' : dayName,
      day: String(d.getDate()),
      month: monthName,
    });
  }
  return out;
}

export type SlotState = 'free' | 'taken' | 'sel' | 'mine' | 'past';
export type SlotInfo = { time: string; state: SlotState };

/**
 * Genera slots dinámicos a partir del horario operativo de la facility.
 * El último slot empieza en `closesAt - slotMinutes` (no se solapa con cierre).
 * Los estados son determinísticos a partir del facilityId+dateIso para que el
 * mock no parpadee entre renders.
 */
export function slotsFor(facilityId: string, dateIso: string): SlotInfo[] {
  const f = findFacility(facilityId);
  if (!f) return [];

  const [openH, openM] = f.opensAt.split(':').map(Number) as [number, number];
  const [closeH, closeM] = f.closesAt.split(':').map(Number) as [number, number];
  const startMin = openH * 60 + openM;
  const endMin = closeH * 60 + closeM;

  const out: SlotInfo[] = [];
  let seed = 0;
  for (let i = 0; i < (facilityId + dateIso).length; i++) {
    seed = (seed * 31 + (facilityId + dateIso).charCodeAt(i)) >>> 0;
  }
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const nowMin = new Date().getHours() * 60 + new Date().getMinutes();
  const today = new Date().toISOString().slice(0, 10);
  const isToday = dateIso === today;

  for (let m = startMin; m + f.slotMinutes <= endMin; m += f.slotMinutes) {
    const h = Math.floor(m / 60);
    const min = m % 60;
    const time = `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
    let state: SlotState;
    if (isToday && m < nowMin) state = 'past';
    else {
      const r = rand();
      if (r < 0.18) state = 'taken';
      else if (r < 0.22) state = 'mine';
      else state = 'free';
    }
    out.push({ time, state });
  }
  return out;
}

export type BookingMock = {
  id: string;
  facilityId: string;
  facilityName: string;
  campus: Campus;
  sport: Sport;
  startsAt: string;
  endsAt: string;
  status: BookingStatus;
  qrToken: string;
  cancelledAt?: string;
};

export const BOOKINGS: BookingMock[] = [
  {
    id: 'bk-001',
    facilityId: 'fac-tenis-1',
    facilityName: 'Cancha de Tenis 1',
    campus: 'sur',
    sport: 'tenis',
    startsAt: '2026-05-11T17:00:00-07:00',
    endsAt:   '2026-05-11T18:00:00-07:00',
    status: 'auto_approved',
    qrToken: 'SDP-11MAY-T1-1700',
  },
  {
    id: 'bk-002',
    facilityId: 'fac-fut-7',
    facilityName: 'Cancha de Fútbol 7',
    campus: 'sur',
    sport: 'futbol',
    startsAt: '2026-05-12T19:00:00-07:00',
    endsAt:   '2026-05-12T20:00:00-07:00',
    status: 'pending_review',
    qrToken: 'SDP-12MAY-F7-1900',
  },
  {
    id: 'bk-003',
    facilityId: 'fac-cent-bball',
    facilityName: 'Cancha de Basketball',
    campus: 'centro',
    sport: 'basquetbol',
    startsAt: '2026-05-14T08:00:00-07:00',
    endsAt:   '2026-05-14T09:00:00-07:00',
    status: 'approved',
    qrToken: 'SDP-14MAY-BB-0800',
  },
  {
    id: 'bk-004',
    facilityId: 'fac-pp-1',
    facilityName: 'Mesa de Ping pong 1',
    campus: 'sur',
    sport: 'ping_pong',
    startsAt: '2026-05-06T20:00:00-07:00',
    endsAt:   '2026-05-06T20:30:00-07:00',
    status: 'completed',
    qrToken: 'SDP-06MAY-PP1-2000',
  },
  {
    id: 'bk-005',
    facilityId: 'fac-tenis-2',
    facilityName: 'Cancha de Tenis 2',
    campus: 'sur',
    sport: 'tenis',
    startsAt: '2026-05-04T15:00:00-07:00',
    endsAt:   '2026-05-04T16:00:00-07:00',
    status: 'cancelled',
    qrToken: 'SDP-04MAY-T2-1500',
    cancelledAt: '2026-05-04T10:00:00-07:00',
  },
];

export function findBooking(id: string): BookingMock | undefined {
  return BOOKINGS.find((b) => b.id === id);
}

export function bookingsByTab(tab: 'proximas' | 'pasadas' | 'canceladas'): BookingMock[] {
  const live: BookingStatus[] = ['pending_review', 'approved', 'auto_approved'];
  if (tab === 'proximas')   return BOOKINGS.filter((b) => live.includes(b.status));
  if (tab === 'pasadas')    return BOOKINGS.filter((b) => b.status === 'completed' || b.status === 'no_show');
  return BOOKINGS.filter((b) => b.status === 'cancelled');
}

export type ReviewItem = {
  id: string;
  name: string;
  studentId: string;
  email: string;
  minutesAgo: number;
  basicPhotoUrl?: string;
  idPhotoUrl?: string;
  prevBookings: number;
  prevNoShows: number;
};

export const REVIEW_QUEUE: ReviewItem[] = [
  { id: 'rev-1', name: 'Andrea Quiroz Bórquez',     studentId: '00018342', email: '00018342@potros.itson.edu.mx', minutesAgo: 6,   prevBookings: 3, prevNoShows: 0 },
  { id: 'rev-2', name: 'Diego Salazar Velderrain',  studentId: '00017921', email: '00017921@potros.itson.edu.mx', minutesAgo: 23,  prevBookings: 1, prevNoShows: 0 },
  { id: 'rev-3', name: 'Ximena Robles Madrid',      studentId: '00019104', email: '00019104@potros.itson.edu.mx', minutesAgo: 47,  prevBookings: 0, prevNoShows: 0 },
  { id: 'rev-4', name: 'Iván Camarillo Esquer',     studentId: '00018776', email: '00018776@potros.itson.edu.mx', minutesAgo: 92,  prevBookings: 4, prevNoShows: 1 },
  { id: 'rev-5', name: 'Paola Trujillo Ruiz',       studentId: '00019233', email: '00019233@potros.itson.edu.mx', minutesAgo: 134, prevBookings: 2, prevNoShows: 0 },
];

export function findReview(id: string): ReviewItem | undefined {
  return REVIEW_QUEUE.find((r) => r.id === id);
}

export type AdminUser = {
  id: string;
  name: string;
  studentId: string;
  email: string;
  verification: Database['public']['Enums']['verification_status'];
  bookings: number;
  noShows: number;
  isProblematic: boolean;
};

export const ADMIN_USERS: AdminUser[] = [
  { id: 'u-1', name: 'Andrea Quiroz Bórquez',    studentId: '00018342', email: '00018342@potros.itson.edu.mx', verification: 'verificado', bookings: 24, noShows: 0, isProblematic: false },
  { id: 'u-2', name: 'Diego Salazar Velderrain', studentId: '00017921', email: '00017921@potros.itson.edu.mx', verification: 'foto_basica', bookings: 5, noShows: 0, isProblematic: false },
  { id: 'u-3', name: 'Ximena Robles Madrid',     studentId: '00019104', email: '00019104@potros.itson.edu.mx', verification: 'sin_fotos',   bookings: 0, noShows: 0, isProblematic: false },
  { id: 'u-4', name: 'Roberto Ayala Ríos',       studentId: '00016544', email: '00016544@potros.itson.edu.mx', verification: 'verificado', bookings: 41, noShows: 4, isProblematic: true },
  { id: 'u-5', name: 'Ivanna Sotelo Pérez',      studentId: '00018901', email: '00018901@potros.itson.edu.mx', verification: 'verificado', bookings: 12, noShows: 1, isProblematic: false },
];

export function formatDateLong(iso: string): string {
  const d = new Date(iso);
  const dow = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'][d.getDay()] ?? '';
  const m = MONTH_LABELS[d.getMonth()] ?? '';
  return `${dow} ${d.getDate()} de ${m}, ${d.getFullYear()}`;
}

export function formatDateShort(iso: string): { day: string; date: string; month: string } {
  const d = new Date(iso);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const same = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  let label: string;
  if (same(d, today)) label = 'Hoy';
  else if (same(d, tomorrow)) label = 'Mañana';
  else label = DAY_LABELS[d.getDay()] ?? '';
  return {
    day: label,
    date: String(d.getDate()),
    month: MONTH_LABELS[d.getMonth()] ?? '',
  };
}

export function formatTimeRange(startIso: string, endIso: string): string {
  const fmt = (iso: string) => {
    const d = new Date(iso);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };
  return `${fmt(startIso)} – ${fmt(endIso)}`;
}
