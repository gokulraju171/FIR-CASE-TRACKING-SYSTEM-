import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database types (generated from schema)
export type Database = {
  public: {
    Tables: {
      app_user: {
        Row: {
          id: string
          name: string
          email: string | null
          phone: string | null
          role: 'citizen' | 'officer' | 'prosecutor' | 'admin'
          station_id: string | null
          password_hash: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          email?: string | null
          phone?: string | null
          role: 'citizen' | 'officer' | 'prosecutor' | 'admin'
          station_id?: string | null
          password_hash?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string | null
          phone?: string | null
          role?: 'citizen' | 'officer' | 'prosecutor' | 'admin'
          station_id?: string | null
          password_hash?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      station: {
        Row: {
          id: string
          name: string
          code: string | null
          district: string | null
          state: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          code?: string | null
          district?: string | null
          state?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          code?: string | null
          district?: string | null
          state?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      fir: {
        Row: {
          id: string
          fir_number: string
          year: number
          station_id: string
          created_by: string | null
          citizen_id: string | null
          summary: string | null
          status: 'registered' | 'under_investigation' | 'closed'
          sections: any
          filed_at: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          fir_number: string
          year: number
          station_id: string
          created_by?: string | null
          citizen_id?: string | null
          summary?: string | null
          status?: 'registered' | 'under_investigation' | 'closed'
          sections?: any
          filed_at?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          fir_number?: string
          year?: number
          station_id?: string
          created_by?: string | null
          citizen_id?: string | null
          summary?: string | null
          status?: 'registered' | 'under_investigation' | 'closed'
          sections?: any
          filed_at?: string
          created_at?: string
          updated_at?: string
        }
      }
      case_table: {
        Row: {
          id: string
          fir_id: string
          court_name: string | null
          case_number: string | null
          status: 'pre_trial' | 'trial' | 'disposed' | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          fir_id: string
          court_name?: string | null
          case_number?: string | null
          status?: 'pre_trial' | 'trial' | 'disposed' | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          fir_id?: string
          court_name?: string | null
          case_number?: string | null
          status?: 'pre_trial' | 'trial' | 'disposed' | null
          created_at?: string
          updated_at?: string
        }
      }
      case_event: {
        Row: {
          id: string
          case_id: string | null
          fir_id: string | null
          type: string
          actor_user_id: string | null
          occurred_at: string
          notes: string | null
          meta: any
          event_hash: string | null
          created_at: string
        }
        Insert: {
          id?: string
          case_id?: string | null
          fir_id?: string | null
          type: string
          actor_user_id?: string | null
          occurred_at: string
          notes?: string | null
          meta?: any
          event_hash?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          case_id?: string | null
          fir_id?: string | null
          type?: string
          actor_user_id?: string | null
          occurred_at?: string
          notes?: string | null
          meta?: any
          event_hash?: string | null
          created_at?: string
        }
      }
      evidence: {
        Row: {
          id: string
          case_id: string | null
          kind: string | null
          file_url: string | null
          filename: string | null
          content_type: string | null
          size_bytes: number | null
          checksum_sha256: string | null
          added_by: string | null
          collected_at: string | null
          chain: any
          created_at: string
        }
        Insert: {
          id?: string
          case_id?: string | null
          kind?: string | null
          file_url?: string | null
          filename?: string | null
          content_type?: string | null
          size_bytes?: number | null
          checksum_sha256?: string | null
          added_by?: string | null
          collected_at?: string | null
          chain?: any
          created_at?: string
        }
        Update: {
          id?: string
          case_id?: string | null
          kind?: string | null
          file_url?: string | null
          filename?: string | null
          content_type?: string | null
          size_bytes?: number | null
          checksum_sha256?: string | null
          added_by?: string | null
          collected_at?: string | null
          chain?: any
          created_at?: string
        }
      }
      party: {
        Row: {
          id: string
          fir_id: string | null
          case_id: string | null
          role: string
          name: string
          contact: string | null
          address: string | null
          ids: any
          created_at: string
        }
        Insert: {
          id?: string
          fir_id?: string | null
          case_id?: string | null
          role: string
          name: string
          contact?: string | null
          address?: string | null
          ids?: any
          created_at?: string
        }
        Update: {
          id?: string
          fir_id?: string | null
          case_id?: string | null
          role?: string
          name?: string
          contact?: string | null
          address?: string | null
          ids?: any
          created_at?: string
        }
      }
      assignment: {
        Row: {
          id: string
          user_id: string
          case_id: string | null
          role: string | null
          assigned_at: string
        }
        Insert: {
          id?: string
          user_id: string
          case_id?: string | null
          role?: string | null
          assigned_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          case_id?: string | null
          role?: string | null
          assigned_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      user_role: 'citizen' | 'officer' | 'prosecutor' | 'admin'
      case_status: 'pre_trial' | 'trial' | 'disposed'
      fir_status: 'registered' | 'under_investigation' | 'closed'
    }
  }
}
