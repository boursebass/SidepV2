/**
 * Tipos del schema `public` de Supabase para SIDEP.
 *
 * Sincronizado con:
 *   - supabase/migrations/0001_init.sql
 *   - supabase/migrations/0002_add_ping_pong_sport.sql
 *
 * Para regenerar automáticamente cuando agregues más migraciones:
 *   1. supabase login   (una vez, abre browser)
 *   2. npx supabase gen types typescript \
 *        --project-id ygeeifxxpzhqwugcyqkc --schema public \
 *        > src/types/database.ts
 *
 * Cero `any` en código de aplicación.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          student_id: string | null;
          phone: string | null;
          role: 'student' | 'admin';
          verification_status: 'sin_fotos' | 'foto_basica' | 'verificado';
          absences: number;
          is_problematic: boolean;
          blocked_until: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          student_id?: string | null;
          phone?: string | null;
          role?: 'student' | 'admin';
          verification_status?: 'sin_fotos' | 'foto_basica' | 'verificado';
          absences?: number;
          is_problematic?: boolean;
          blocked_until?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
        Relationships: [];
      };
      facilities: {
        Row: {
          id: string;
          name: string;
          campus: 'sur' | 'centro';
          sport:
            | 'futbol' | 'basquetbol' | 'voleibol' | 'tenis'
            | 'natacion' | 'gimnasio' | 'atletismo' | 'beisbol' | 'ping_pong';
          capacity: number;
          slot_minutes: number;
          opens_at: string;
          closes_at: string;
          active: boolean;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          campus: 'sur' | 'centro';
          sport:
            | 'futbol' | 'basquetbol' | 'voleibol' | 'tenis'
            | 'natacion' | 'gimnasio' | 'atletismo' | 'beisbol' | 'ping_pong';
          capacity?: number;
          slot_minutes?: number;
          opens_at?: string;
          closes_at?: string;
          active?: boolean;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['facilities']['Insert']>;
        Relationships: [];
      };
      bookings: {
        Row: {
          id: string;
          user_id: string;
          facility_id: string;
          starts_at: string;
          ends_at: string;
          during: unknown;
          status:
            | 'pending_review' | 'approved' | 'auto_approved'
            | 'cancelled' | 'completed' | 'no_show';
          qr_token: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          cancel_reason: string | null;
          reminded_at: string | null;
          checked_in_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          facility_id: string;
          starts_at: string;
          ends_at: string;
          status:
            | 'pending_review' | 'approved' | 'auto_approved'
            | 'cancelled' | 'completed' | 'no_show';
          qr_token?: string | null;
          cancelled_at?: string | null;
          cancelled_by?: string | null;
          cancel_reason?: string | null;
          reminded_at?: string | null;
          checked_in_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['bookings']['Insert']>;
        Relationships: [
          { foreignKeyName: 'bookings_user_id_fkey'; columns: ['user_id']; referencedRelation: 'profiles'; referencedColumns: ['id'] },
          { foreignKeyName: 'bookings_facility_id_fkey'; columns: ['facility_id']; referencedRelation: 'facilities'; referencedColumns: ['id'] }
        ];
      };
      verification_requests: {
        Row: {
          id: string;
          user_id: string;
          basic_photo_url: string;
          id_photo_url: string | null;
          decision: 'pending' | 'approved' | 'rejected';
          decided_by: string | null;
          decided_at: string | null;
          reject_reason: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          basic_photo_url: string;
          id_photo_url?: string | null;
          decision?: 'pending' | 'approved' | 'rejected';
          decided_by?: string | null;
          decided_at?: string | null;
          reject_reason?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['verification_requests']['Insert']>;
        Relationships: [
          { foreignKeyName: 'verification_requests_user_id_fkey'; columns: ['user_id']; referencedRelation: 'profiles'; referencedColumns: ['id'] }
        ];
      };
      audit_log: {
        Row: {
          id: number;
          actor_id: string | null;
          action: string;
          entity: string;
          entity_id: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: number;
          actor_id?: string | null;
          action: string;
          entity: string;
          entity_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['audit_log']['Insert']>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      verification_status: 'sin_fotos' | 'foto_basica' | 'verificado';
      booking_status:
        | 'pending_review'
        | 'approved'
        | 'auto_approved'
        | 'cancelled'
        | 'completed'
        | 'no_show';
      campus: 'sur' | 'centro';
      user_role: 'student' | 'admin';
      sport:
        | 'futbol'
        | 'basquetbol'
        | 'voleibol'
        | 'tenis'
        | 'natacion'
        | 'gimnasio'
        | 'atletismo'
        | 'beisbol'
        | 'ping_pong';
      verification_decision: 'pending' | 'approved' | 'rejected';
    };
    CompositeTypes: Record<string, never>;
  };
};
