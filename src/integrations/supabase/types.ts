export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      equipes: {
        Row: {
          alunos: NonNullable<Json>
          created_at: string
          created_by: string
          descricao: string | null
          id: string
          nome: string
          periodo: string | null
          semestre: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alunos?: NonNullable<Json>
          created_at?: string
          created_by: string
          descricao?: string | null
          id?: string
          nome: string
          periodo?: string | null
          semestre?: string | null
          updated_at?: string
        }
        Update: {
          alunos?: NonNullable<Json>
          created_at?: string
          created_by?: string
          descricao?: string | null
          id?: string
          nome?: string
          periodo?: string | null
          semestre?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      exams: {
        Row: {
          created_at: string
          created_by: string
          discipline: Database["public"]["Enums"]["discipline"]
          id: string
          question_ids: string[]
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          discipline: Database["public"]["Enums"]["discipline"]
          id?: string
          question_ids: string[]
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string
          discipline?: Database["public"]["Enums"]["discipline"]
          id?: string
          question_ids?: string[]
          title?: string
        }
        Relationships: []
      }
      experimentos: {
        Row: {
          created_at: string
          created_by: string
          data_aplicacao: string | null
          fatores: NonNullable<Json>
          hipoteses: NonNullable<Json>
          id: string
          metricas: NonNullable<Json>
          objetivo: string | null
          personas: NonNullable<Json>
          projeto_id: string
          questoes: NonNullable<Json>
          resultados: NonNullable<Json>
          satisfacao_respostas: NonNullable<Json>
          tarefas: NonNullable<Json>
          tcle: NonNullable<Json>
          tecnicas: NonNullable<Json>
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          data_aplicacao?: string | null
          fatores?: NonNullable<Json>
          hipoteses?: NonNullable<Json>
          id?: string
          metricas?: NonNullable<Json>
          objetivo?: string | null
          personas?: NonNullable<Json>
          projeto_id: string
          questoes?: NonNullable<Json>
          resultados?: NonNullable<Json>
          satisfacao_respostas?: NonNullable<Json>
          tarefas?: NonNullable<Json>
          tcle?: NonNullable<Json>
          tecnicas?: NonNullable<Json>
          titulo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          data_aplicacao?: string | null
          fatores?: NonNullable<Json>
          hipoteses?: NonNullable<Json>
          id?: string
          metricas?: NonNullable<Json>
          objetivo?: string | null
          personas?: NonNullable<Json>
          projeto_id?: string
          questoes?: NonNullable<Json>
          resultados?: NonNullable<Json>
          satisfacao_respostas?: NonNullable<Json>
          tarefas?: NonNullable<Json>
          tcle?: NonNullable<Json>
          tecnicas?: NonNullable<Json>
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "experimentos_projeto_id_fkey"
            columns: ["projeto_id"]
            isOneToOne: false
            referencedRelation: "projetos"
            referencedColumns: ["id"]
          },
        ]
      }
      ferramentas_dados: {
        Row: {
          chave: string
          created_at: string
          dados: NonNullable<Json>
          id: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          chave: string
          created_at?: string
          dados?: NonNullable<Json>
          id?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          chave?: string
          created_at?: string
          dados?: NonNullable<Json>
          id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      nuvem_palavras: {
        Row: {
          created_at: string
          id: string
          palavra: string
          participante: string | null
          sessao_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          palavra: string
          participante?: string | null
          sessao_id: string
        }
        Update: {
          created_at?: string
          id?: string
          palavra?: string
          participante?: string | null
          sessao_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nuvem_palavras_sessao_id_fkey"
            columns: ["sessao_id"]
            isOneToOne: false
            referencedRelation: "nuvem_sessoes"
            referencedColumns: ["id"]
          },
        ]
      }
      nuvem_sessoes: {
        Row: {
          ativa: boolean
          created_at: string
          criado_por: string | null
          id: string
          pergunta: string | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          created_at?: string
          criado_por?: string | null
          id?: string
          pergunta?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          ativa?: boolean
          created_at?: string
          criado_por?: string | null
          id?: string
          pergunta?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      pi_config_fases: {
        Row: {
          config_id: string
          created_at: string
          data_limite: string | null
          descricao: string
          disciplina: string
          fase_num: number
          id: string
          pontos_max: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          config_id: string
          created_at?: string
          data_limite?: string | null
          descricao: string
          disciplina: string
          fase_num: number
          id?: string
          pontos_max?: number
          updated_at?: string
        }
        Update: {
          config_id?: string
          created_at?: string
          data_limite?: string | null
          descricao?: string
          disciplina?: string
          fase_num?: number
          id?: string
          pontos_max?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pi_config_fases_config_id_fkey"
            columns: ["config_id"]
            isOneToOne: false
            referencedRelation: "pi_configuracoes"
            referencedColumns: ["id"]
          },
        ]
      }
      pi_configuracoes: {
        Row: {
          ativa: boolean
          created_at: string
          criado_por: string
          descricao: string | null
          disciplinas: string[]
          edital_ref: string | null
          id: string
          nome: string
          semestre: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          created_at?: string
          criado_por: string
          descricao?: string | null
          disciplinas?: string[]
          edital_ref?: string | null
          id?: string
          nome: string
          semestre: string
          updated_at?: string
        }
        Update: {
          ativa?: boolean
          created_at?: string
          criado_por?: string
          descricao?: string | null
          disciplinas?: string[]
          edital_ref?: string | null
          id?: string
          nome?: string
          semestre?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          ativo: boolean
          created_at: string
          disciplina: string | null
          display_name: string | null
          email: string
          id: string
          matricula: string | null
          permissions: string[]
          semestre: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          disciplina?: string | null
          display_name?: string | null
          email: string
          id?: string
          matricula?: string | null
          permissions?: string[]
          semestre?: string | null
          user_id: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          disciplina?: string | null
          display_name?: string | null
          email?: string
          id?: string
          matricula?: string | null
          permissions?: string[]
          semestre?: string | null
          user_id?: string
        }
        Relationships: []
      }
      projeto_avaliacoes_pares: {
        Row: {
          avaliado_membro_id: string
          avaliador_membro_id: string
          created_at: string
          fase_id: string | null
          id: string
          pontos: number
          projeto_id: string
        }
        ComputedFields: never
        Insert: {
          avaliado_membro_id: string
          avaliador_membro_id: string
          created_at?: string
          fase_id?: string | null
          id?: string
          pontos?: number
          projeto_id: string
        }
        Update: {
          avaliado_membro_id?: string
          avaliador_membro_id?: string
          created_at?: string
          fase_id?: string | null
          id?: string
          pontos?: number
          projeto_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projeto_avaliacoes_pares_avaliado_membro_id_fkey"
            columns: ["avaliado_membro_id"]
            isOneToOne: false
            referencedRelation: "projeto_membros"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projeto_avaliacoes_pares_avaliador_membro_id_fkey"
            columns: ["avaliador_membro_id"]
            isOneToOne: false
            referencedRelation: "projeto_membros"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projeto_avaliacoes_pares_fase_id_fkey"
            columns: ["fase_id"]
            isOneToOne: false
            referencedRelation: "projeto_fases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projeto_avaliacoes_pares_projeto_id_fkey"
            columns: ["projeto_id"]
            isOneToOne: false
            referencedRelation: "projetos_interdisciplinares"
            referencedColumns: ["id"]
          },
        ]
      }
      projeto_documentos: {
        Row: {
          created_at: string
          id: string
          projeto_id: string
          tipo: string | null
          titulo: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          projeto_id: string
          tipo?: string | null
          titulo: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          projeto_id?: string
          tipo?: string | null
          titulo?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "projeto_documentos_projeto_id_fkey"
            columns: ["projeto_id"]
            isOneToOne: false
            referencedRelation: "projetos_interdisciplinares"
            referencedColumns: ["id"]
          },
        ]
      }
      projeto_fases: {
        Row: {
          avaliado_por: string | null
          created_at: string
          data_limite: string | null
          descricao: string
          disciplina: string
          entregavel_url: string | null
          fase_num: number
          feedback: string | null
          id: string
          nota: number | null
          pontos_max: number | null
          projeto_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avaliado_por?: string | null
          created_at?: string
          data_limite?: string | null
          descricao: string
          disciplina: string
          entregavel_url?: string | null
          fase_num: number
          feedback?: string | null
          id?: string
          nota?: number | null
          pontos_max?: number | null
          projeto_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          avaliado_por?: string | null
          created_at?: string
          data_limite?: string | null
          descricao?: string
          disciplina?: string
          entregavel_url?: string | null
          fase_num?: number
          feedback?: string | null
          id?: string
          nota?: number | null
          pontos_max?: number | null
          projeto_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projeto_fases_projeto_id_fkey"
            columns: ["projeto_id"]
            isOneToOne: false
            referencedRelation: "projetos_interdisciplinares"
            referencedColumns: ["id"]
          },
        ]
      }
      projeto_membros: {
        Row: {
          created_at: string
          email: string | null
          id: string
          matricula: string | null
          nome: string
          projeto_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          matricula?: string | null
          nome: string
          projeto_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          matricula?: string | null
          nome?: string
          projeto_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projeto_membros_projeto_id_fkey"
            columns: ["projeto_id"]
            isOneToOne: false
            referencedRelation: "projetos_interdisciplinares"
            referencedColumns: ["id"]
          },
        ]
      }
      projeto_professores: {
        Row: {
          created_at: string
          disciplina: string
          id: string
          projeto_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          disciplina: string
          id?: string
          projeto_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          disciplina?: string
          id?: string
          projeto_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projeto_professores_projeto_id_fkey"
            columns: ["projeto_id"]
            isOneToOne: false
            referencedRelation: "projetos_interdisciplinares"
            referencedColumns: ["id"]
          },
        ]
      }
      projetos: {
        Row: {
          created_at: string
          created_by: string
          descricao: string | null
          equipe_id: string
          id: string
          nome: string
          software_avaliado: string | null
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          descricao?: string | null
          equipe_id: string
          id?: string
          nome: string
          software_avaliado?: string | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          descricao?: string | null
          equipe_id?: string
          id?: string
          nome?: string
          software_avaliado?: string | null
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "projetos_equipe_id_fkey"
            columns: ["equipe_id"]
            isOneToOne: false
            referencedRelation: "equipes"
            referencedColumns: ["id"]
          },
        ]
      }
      projetos_interdisciplinares: {
        Row: {
          config_id: string | null
          created_at: string
          criado_por: string
          disciplinas: string[]
          edital_ref: string | null
          id: string
          mini_mundo: string | null
          nome: string
          semestre: string | null
          status: string
          tema: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          config_id?: string | null
          created_at?: string
          criado_por: string
          disciplinas?: string[]
          edital_ref?: string | null
          id?: string
          mini_mundo?: string | null
          nome: string
          semestre?: string | null
          status?: string
          tema?: string | null
          updated_at?: string
        }
        Update: {
          config_id?: string | null
          created_at?: string
          criado_por?: string
          disciplinas?: string[]
          edital_ref?: string | null
          id?: string
          mini_mundo?: string | null
          nome?: string
          semestre?: string | null
          status?: string
          tema?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projetos_interdisciplinares_config_id_fkey"
            columns: ["config_id"]
            isOneToOne: false
            referencedRelation: "pi_configuracoes"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          answer_explanation: string | null
          context_text: string | null
          correct_answer: string | null
          created_at: string
          difficulty: Database["public"]["Enums"]["difficulty_level"]
          discipline: Database["public"]["Enums"]["discipline"]
          discursive_answer: string | null
          id: string
          image_url: string | null
          option_a: string | null
          option_b: string | null
          option_c: string | null
          option_d: string | null
          option_e: string | null
          question_type: Database["public"]["Enums"]["question_type"]
          statement: string
          topic: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer_explanation?: string | null
          context_text?: string | null
          correct_answer?: string | null
          created_at?: string
          difficulty?: Database["public"]["Enums"]["difficulty_level"]
          discipline: Database["public"]["Enums"]["discipline"]
          discursive_answer?: string | null
          id?: string
          image_url?: string | null
          option_a?: string | null
          option_b?: string | null
          option_c?: string | null
          option_d?: string | null
          option_e?: string | null
          question_type?: Database["public"]["Enums"]["question_type"]
          statement: string
          topic: string
          updated_at?: string
        }
        Update: {
          answer_explanation?: string | null
          context_text?: string | null
          correct_answer?: string | null
          created_at?: string
          difficulty?: Database["public"]["Enums"]["difficulty_level"]
          discipline?: Database["public"]["Enums"]["discipline"]
          discursive_answer?: string | null
          id?: string
          image_url?: string | null
          option_a?: string | null
          option_b?: string | null
          option_c?: string | null
          option_d?: string | null
          option_e?: string | null
          question_type?: Database["public"]["Enums"]["question_type"]
          statement?: string
          topic?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "professor" | "gestor"
      difficulty_level: "easy" | "medium" | "hard"
      discipline:
        | "engenharia-software-1"
        | "engenharia-software-2"
        | "projetos-interface"
        | "engenharia-software-ead"
      question_type: "multiple_choice" | "discursive"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "professor", "gestor"],
      difficulty_level: ["easy", "medium", "hard"],
      discipline: [
        "engenharia-software-1",
        "engenharia-software-2",
        "projetos-interface",
        "engenharia-software-ead",
      ],
      question_type: ["multiple_choice", "discursive"],
    },
  },
} as const
