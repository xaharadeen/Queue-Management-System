export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      queue_reports: {
        Row: {
          category: 'Emergency Report' | 'Reporting Sick' | 'Check Up'
          created_at: string | null
          id: string
          is_child_sick: boolean | null
          status: string | null
          user_id: string
        }
        Insert: {
          category: 'Emergency Report' | 'Reporting Sick' | 'Check Up'
          created_at?: string | null
          id?: string
          is_child_sick?: boolean | null
          status?: string | null
          user_id: string
        }
        Update: {
          category?: 'Emergency Report' | 'Reporting Sick' | 'Check Up'
          created_at?: string | null
          id?: string
          is_child_sick?: boolean | null
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "queue_reports_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      users: {
        Row: {
          contact_address: string
          created_at: string | null
          full_name: string
          id: string
          phone_number: string
        }
        Insert: {
          contact_address: string
          created_at?: string | null
          full_name: string
          id?: string
          phone_number: string
        }
        Update: {
          contact_address?: string
          created_at?: string | null
          full_name?: string
          id?: string
          phone_number?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      report_category: 'Emergency Report' | 'Reporting Sick' | 'Check Up'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
