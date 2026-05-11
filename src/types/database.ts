/**
 * Generado por:
 *
 *   npx supabase gen types typescript --project-id <PROJECT_REF> --schema public > src/types/database.ts
 *
 * O contra DB local:
 *
 *   npx supabase gen types typescript --local --schema public > src/types/database.ts
 *
 * Regenerar después de cada migration. Cero `any` en código de aplicación.
 *
 * Stub temporal mientras se genera — REEMPLAZAR con la salida del comando.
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
    Tables: Record<string, never>;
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
