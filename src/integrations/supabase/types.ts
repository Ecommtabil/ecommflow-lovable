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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      boletos: {
        Row: {
          arquivo_pdf: string | null
          cliente_id: number
          cobranca_id: number | null
          competencia: string
          divergencia: string | null
          enviado_em: string | null
          escritorio_id: number
          gerado_em: string | null
          id: number
          nosso_numero: string | null
          pago_em: string | null
          tarefa_enviar_id: number | null
          tarefa_gerar_id: number | null
          valor: number
          valor_pago: number | null
          vencimento: string
        }
        ComputedFields: never
        Insert: {
          arquivo_pdf?: string | null
          cliente_id: number
          cobranca_id?: number | null
          competencia: string
          divergencia?: string | null
          enviado_em?: string | null
          escritorio_id?: number
          gerado_em?: string | null
          id?: number
          nosso_numero?: string | null
          pago_em?: string | null
          tarefa_enviar_id?: number | null
          tarefa_gerar_id?: number | null
          valor: number
          valor_pago?: number | null
          vencimento: string
        }
        Update: {
          arquivo_pdf?: string | null
          cliente_id?: number
          cobranca_id?: number | null
          competencia?: string
          divergencia?: string | null
          enviado_em?: string | null
          escritorio_id?: number
          gerado_em?: string | null
          id?: number
          nosso_numero?: string | null
          pago_em?: string | null
          tarefa_enviar_id?: number | null
          tarefa_gerar_id?: number | null
          valor?: number
          valor_pago?: number | null
          vencimento?: string
        }
        Relationships: [
          {
            foreignKeyName: "boletos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "boletos_escritorio_id_fkey"
            columns: ["escritorio_id"]
            isOneToOne: false
            referencedRelation: "escritorios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "boletos_tarefa_enviar_id_fkey"
            columns: ["tarefa_enviar_id"]
            isOneToOne: false
            referencedRelation: "tarefas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "boletos_tarefa_gerar_id_fkey"
            columns: ["tarefa_gerar_id"]
            isOneToOne: false
            referencedRelation: "tarefas"
            referencedColumns: ["id"]
          },
        ]
      }
      clientes: {
        Row: {
          ativo: boolean
          cnpj: string | null
          cod_alter: string | null
          contato: string | null
          contato_documentos: string | null
          criado_em: string
          entrada_escritorio: string | null
          escritorio_id: number
          excluido_em: string | null
          grupo_id: number | null
          id: number
          meio_envio: string | null
          operador_padrao: number | null
          ramo: string | null
          razao_social: string
          regime: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cnpj?: string | null
          cod_alter?: string | null
          contato?: string | null
          contato_documentos?: string | null
          criado_em?: string
          entrada_escritorio?: string | null
          escritorio_id?: number
          excluido_em?: string | null
          grupo_id?: number | null
          id?: number
          meio_envio?: string | null
          operador_padrao?: number | null
          ramo?: string | null
          razao_social: string
          regime?: string | null
        }
        Update: {
          ativo?: boolean
          cnpj?: string | null
          cod_alter?: string | null
          contato?: string | null
          contato_documentos?: string | null
          criado_em?: string
          entrada_escritorio?: string | null
          escritorio_id?: number
          excluido_em?: string | null
          grupo_id?: number | null
          id?: number
          meio_envio?: string | null
          operador_padrao?: number | null
          ramo?: string | null
          razao_social?: string
          regime?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clientes_escritorio_id_fkey"
            columns: ["escritorio_id"]
            isOneToOne: false
            referencedRelation: "escritorios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clientes_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clientes_operador_padrao_fkey"
            columns: ["operador_padrao"]
            isOneToOne: false
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clientes_operador_padrao_fkey"
            columns: ["operador_padrao"]
            isOneToOne: false
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
        ]
      }
      conciliacao_boletos: {
        Row: {
          arquivo: string
          boleto_id: number | null
          conciliado_em: string
          conciliado_por: number | null
          documento: string | null
          escritorio_id: number
          id: number
          mensagens: string | null
          nosso_numero: string | null
          pagador: string | null
          resultado: string
          valor_pdf: number | null
          vencimento_pdf: string | null
        }
        ComputedFields: never
        Insert: {
          arquivo: string
          boleto_id?: number | null
          conciliado_em?: string
          conciliado_por?: number | null
          documento?: string | null
          escritorio_id: number
          id?: number
          mensagens?: string | null
          nosso_numero?: string | null
          pagador?: string | null
          resultado: string
          valor_pdf?: number | null
          vencimento_pdf?: string | null
        }
        Update: {
          arquivo?: string
          boleto_id?: number | null
          conciliado_em?: string
          conciliado_por?: number | null
          documento?: string | null
          escritorio_id?: number
          id?: number
          mensagens?: string | null
          nosso_numero?: string | null
          pagador?: string | null
          resultado?: string
          valor_pdf?: number | null
          vencimento_pdf?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conciliacao_boletos_boleto_id_fkey"
            columns: ["boleto_id"]
            isOneToOne: false
            referencedRelation: "boletos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_boletos_boleto_id_fkey"
            columns: ["boleto_id"]
            isOneToOne: false
            referencedRelation: "vw_boletos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_boletos_conciliado_por_fkey"
            columns: ["conciliado_por"]
            isOneToOne: false
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_boletos_conciliado_por_fkey"
            columns: ["conciliado_por"]
            isOneToOne: false
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conciliacao_boletos_escritorio_id_fkey"
            columns: ["escritorio_id"]
            isOneToOne: false
            referencedRelation: "escritorios"
            referencedColumns: ["id"]
          },
        ]
      }
      departamentos: {
        Row: {
          ativo: boolean
          escritorio_id: number
          id: number
          nome: string
          restrito_gestor: boolean
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          escritorio_id?: number
          id?: number
          nome: string
          restrito_gestor?: boolean
        }
        Update: {
          ativo?: boolean
          escritorio_id?: number
          id?: number
          nome?: string
          restrito_gestor?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "departamentos_escritorio_id_fkey"
            columns: ["escritorio_id"]
            isOneToOne: false
            referencedRelation: "escritorios"
            referencedColumns: ["id"]
          },
        ]
      }
      escritorios: {
        Row: {
          ativo: boolean
          cnpj: string | null
          criado_em: string
          id: number
          nome: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cnpj?: string | null
          criado_em?: string
          id?: number
          nome: string
          slug: string
        }
        Update: {
          ativo?: boolean
          cnpj?: string | null
          criado_em?: string
          id?: number
          nome?: string
          slug?: string
        }
        Relationships: []
      }
      grupos: {
        Row: {
          escritorio_id: number
          id: number
          nome: string
        }
        ComputedFields: never
        Insert: {
          escritorio_id?: number
          id?: number
          nome: string
        }
        Update: {
          escritorio_id?: number
          id?: number
          nome?: string
        }
        Relationships: [
          {
            foreignKeyName: "grupos_escritorio_id_fkey"
            columns: ["escritorio_id"]
            isOneToOne: false
            referencedRelation: "escritorios"
            referencedColumns: ["id"]
          },
        ]
      }
      historico_tarefas: {
        Row: {
          acao: string
          detalhe: string | null
          id: number
          operador_id: number | null
          registrado_em: string
          status_anterior: Database["public"]["Enums"]["status_tarefa"] | null
          status_novo: Database["public"]["Enums"]["status_tarefa"] | null
          tarefa_id: number
        }
        ComputedFields: never
        Insert: {
          acao: string
          detalhe?: string | null
          id?: number
          operador_id?: number | null
          registrado_em?: string
          status_anterior?: Database["public"]["Enums"]["status_tarefa"] | null
          status_novo?: Database["public"]["Enums"]["status_tarefa"] | null
          tarefa_id: number
        }
        Update: {
          acao?: string
          detalhe?: string | null
          id?: number
          operador_id?: number | null
          registrado_em?: string
          status_anterior?: Database["public"]["Enums"]["status_tarefa"] | null
          status_novo?: Database["public"]["Enums"]["status_tarefa"] | null
          tarefa_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "historico_tarefas_operador_id_fkey"
            columns: ["operador_id"]
            isOneToOne: false
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "historico_tarefas_operador_id_fkey"
            columns: ["operador_id"]
            isOneToOne: false
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "historico_tarefas_tarefa_id_fkey"
            columns: ["tarefa_id"]
            isOneToOne: false
            referencedRelation: "tarefas"
            referencedColumns: ["id"]
          },
        ]
      }
      operador_profiles: {
        Row: {
          acesso_financeiro: boolean
          ativo: boolean
          auth_id: string | null
          criado_em: string
          email: string | null
          escritorio_id: number
          id: number
          nome: string
          ultimo_acesso: string | null
          usuario: string
        }
        ComputedFields: never
        Insert: {
          acesso_financeiro?: boolean
          ativo?: boolean
          auth_id?: string | null
          criado_em?: string
          email?: string | null
          escritorio_id?: number
          id?: number
          nome: string
          ultimo_acesso?: string | null
          usuario: string
        }
        Update: {
          acesso_financeiro?: boolean
          ativo?: boolean
          auth_id?: string | null
          criado_em?: string
          email?: string | null
          escritorio_id?: number
          id?: number
          nome?: string
          ultimo_acesso?: string | null
          usuario?: string
        }
        Relationships: [
          {
            foreignKeyName: "operador_profiles_escritorio_id_fkey"
            columns: ["escritorio_id"]
            isOneToOne: false
            referencedRelation: "escritorios"
            referencedColumns: ["id"]
          },
        ]
      }
      rotina_etapas: {
        Row: {
          id: number
          nome: string
          ordem: number
          rotina_id: number
        }
        ComputedFields: never
        Insert: {
          id?: number
          nome: string
          ordem: number
          rotina_id: number
        }
        Update: {
          id?: number
          nome?: string
          ordem?: number
          rotina_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "rotina_etapas_rotina_id_fkey"
            columns: ["rotina_id"]
            isOneToOne: false
            referencedRelation: "rotinas"
            referencedColumns: ["id"]
          },
        ]
      }
      rotinas: {
        Row: {
          acao_financeira: Database["public"]["Enums"]["acao_financeira"] | null
          ativa: boolean
          cliente_id: number | null
          cobranca_id: number | null
          criado_em: string
          criado_por: number | null
          data_unica: string | null
          data_vencimento_boleto: string | null
          departamento_id: number
          descricao: string | null
          dia_mes: number | null
          dia_semana: number | null
          dia_vencimento_boleto: number | null
          dias_antecedencia: number
          escritorio_id: number
          exige_conferencia: boolean
          id: number
          mes_ano: number | null
          observacao: string | null
          operador_id: number | null
          periodicidade: Database["public"]["Enums"]["periodicidade"]
          prioridade: string
          titulo: string
          valor: number | null
        }
        ComputedFields: never
        Insert: {
          acao_financeira?:
            | Database["public"]["Enums"]["acao_financeira"]
            | null
          ativa?: boolean
          cliente_id?: number | null
          cobranca_id?: number | null
          criado_em?: string
          criado_por?: number | null
          data_unica?: string | null
          data_vencimento_boleto?: string | null
          departamento_id: number
          descricao?: string | null
          dia_mes?: number | null
          dia_semana?: number | null
          dia_vencimento_boleto?: number | null
          dias_antecedencia?: number
          escritorio_id?: number
          exige_conferencia?: boolean
          id?: number
          mes_ano?: number | null
          observacao?: string | null
          operador_id?: number | null
          periodicidade: Database["public"]["Enums"]["periodicidade"]
          prioridade?: string
          titulo: string
          valor?: number | null
        }
        Update: {
          acao_financeira?:
            | Database["public"]["Enums"]["acao_financeira"]
            | null
          ativa?: boolean
          cliente_id?: number | null
          cobranca_id?: number | null
          criado_em?: string
          criado_por?: number | null
          data_unica?: string | null
          data_vencimento_boleto?: string | null
          departamento_id?: number
          descricao?: string | null
          dia_mes?: number | null
          dia_semana?: number | null
          dia_vencimento_boleto?: number | null
          dias_antecedencia?: number
          escritorio_id?: number
          exige_conferencia?: boolean
          id?: number
          mes_ano?: number | null
          observacao?: string | null
          operador_id?: number | null
          periodicidade?: Database["public"]["Enums"]["periodicidade"]
          prioridade?: string
          titulo?: string
          valor?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "rotinas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rotinas_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rotinas_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rotinas_departamento_id_fkey"
            columns: ["departamento_id"]
            isOneToOne: false
            referencedRelation: "departamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rotinas_escritorio_id_fkey"
            columns: ["escritorio_id"]
            isOneToOne: false
            referencedRelation: "escritorios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rotinas_operador_id_fkey"
            columns: ["operador_id"]
            isOneToOne: false
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rotinas_operador_id_fkey"
            columns: ["operador_id"]
            isOneToOne: false
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
        ]
      }
      schema_migracoes: {
        Row: {
          aplicada_em: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          aplicada_em?: string
          nome: string
        }
        Update: {
          aplicada_em?: string
          nome?: string
        }
        Relationships: []
      }
      sn_calculos: {
        Row: {
          ano: number
          atualizado_em: string
          atualizado_por: number | null
          cliente_id: number
          criado_em: string
          criado_por: number | null
          dados: NonNullable<Json>
          escritorio_id: number
          id: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          atualizado_em?: string
          atualizado_por?: number | null
          cliente_id: number
          criado_em?: string
          criado_por?: number | null
          dados?: NonNullable<Json>
          escritorio_id: number
          id?: number
        }
        Update: {
          ano?: number
          atualizado_em?: string
          atualizado_por?: number | null
          cliente_id?: number
          criado_em?: string
          criado_por?: number | null
          dados?: NonNullable<Json>
          escritorio_id?: number
          id?: number
        }
        Relationships: [
          {
            foreignKeyName: "sn_calculos_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sn_calculos_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sn_calculos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sn_calculos_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sn_calculos_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sn_calculos_escritorio_id_fkey"
            columns: ["escritorio_id"]
            isOneToOne: false
            referencedRelation: "escritorios"
            referencedColumns: ["id"]
          },
        ]
      }
      sn_tabelas: {
        Row: {
          ano: number
          atualizado_em: string
          atualizado_por: number | null
          escritorio_id: number
          tabela: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          ano: number
          atualizado_em?: string
          atualizado_por?: number | null
          escritorio_id: number
          tabela: NonNullable<Json>
        }
        Update: {
          ano?: number
          atualizado_em?: string
          atualizado_por?: number | null
          escritorio_id?: number
          tabela?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "sn_tabelas_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sn_tabelas_atualizado_por_fkey"
            columns: ["atualizado_por"]
            isOneToOne: false
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sn_tabelas_escritorio_id_fkey"
            columns: ["escritorio_id"]
            isOneToOne: false
            referencedRelation: "escritorios"
            referencedColumns: ["id"]
          },
        ]
      }
      tarefa_etapas: {
        Row: {
          concluida: boolean
          concluida_em: string | null
          concluida_por: number | null
          id: number
          nome: string
          ordem: number
          tarefa_id: number
        }
        ComputedFields: never
        Insert: {
          concluida?: boolean
          concluida_em?: string | null
          concluida_por?: number | null
          id?: number
          nome: string
          ordem: number
          tarefa_id: number
        }
        Update: {
          concluida?: boolean
          concluida_em?: string | null
          concluida_por?: number | null
          id?: number
          nome?: string
          ordem?: number
          tarefa_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "tarefa_etapas_concluida_por_fkey"
            columns: ["concluida_por"]
            isOneToOne: false
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarefa_etapas_concluida_por_fkey"
            columns: ["concluida_por"]
            isOneToOne: false
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarefa_etapas_tarefa_id_fkey"
            columns: ["tarefa_id"]
            isOneToOne: false
            referencedRelation: "tarefas"
            referencedColumns: ["id"]
          },
        ]
      }
      tarefas: {
        Row: {
          acao_financeira: Database["public"]["Enums"]["acao_financeira"] | null
          atualizado_em: string
          cliente_id: number | null
          competencia: string | null
          concluida_em: string | null
          conferida_em: string | null
          conferida_por: number | null
          criado_em: string
          criado_por: number | null
          departamento_id: number
          descricao: string | null
          escritorio_id: number
          exige_conferencia: boolean
          id: number
          iniciada_em: string | null
          observacao: string | null
          operador_id: number
          prazo: string
          prioridade: string
          rotina_id: number | null
          status: Database["public"]["Enums"]["status_tarefa"]
          titulo: string
          valor: number | null
        }
        ComputedFields: never
        Insert: {
          acao_financeira?:
            | Database["public"]["Enums"]["acao_financeira"]
            | null
          atualizado_em?: string
          cliente_id?: number | null
          competencia?: string | null
          concluida_em?: string | null
          conferida_em?: string | null
          conferida_por?: number | null
          criado_em?: string
          criado_por?: number | null
          departamento_id: number
          descricao?: string | null
          escritorio_id?: number
          exige_conferencia?: boolean
          id?: number
          iniciada_em?: string | null
          observacao?: string | null
          operador_id: number
          prazo: string
          prioridade?: string
          rotina_id?: number | null
          status?: Database["public"]["Enums"]["status_tarefa"]
          titulo: string
          valor?: number | null
        }
        Update: {
          acao_financeira?:
            | Database["public"]["Enums"]["acao_financeira"]
            | null
          atualizado_em?: string
          cliente_id?: number | null
          competencia?: string | null
          concluida_em?: string | null
          conferida_em?: string | null
          conferida_por?: number | null
          criado_em?: string
          criado_por?: number | null
          departamento_id?: number
          descricao?: string | null
          escritorio_id?: number
          exige_conferencia?: boolean
          id?: number
          iniciada_em?: string | null
          observacao?: string | null
          operador_id?: number
          prazo?: string
          prioridade?: string
          rotina_id?: number | null
          status?: Database["public"]["Enums"]["status_tarefa"]
          titulo?: string
          valor?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tarefas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarefas_conferida_por_fkey"
            columns: ["conferida_por"]
            isOneToOne: false
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarefas_conferida_por_fkey"
            columns: ["conferida_por"]
            isOneToOne: false
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarefas_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarefas_criado_por_fkey"
            columns: ["criado_por"]
            isOneToOne: false
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarefas_departamento_id_fkey"
            columns: ["departamento_id"]
            isOneToOne: false
            referencedRelation: "departamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarefas_escritorio_id_fkey"
            columns: ["escritorio_id"]
            isOneToOne: false
            referencedRelation: "escritorios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarefas_operador_id_fkey"
            columns: ["operador_id"]
            isOneToOne: false
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarefas_operador_id_fkey"
            columns: ["operador_id"]
            isOneToOne: false
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarefas_rotina_id_fkey"
            columns: ["rotina_id"]
            isOneToOne: false
            referencedRelation: "rotinas"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          operador_id: number
          perfil: Database["public"]["Enums"]["perfil_usuario"]
        }
        ComputedFields: never
        Insert: {
          operador_id: number
          perfil?: Database["public"]["Enums"]["perfil_usuario"]
        }
        Update: {
          operador_id?: number
          perfil?: Database["public"]["Enums"]["perfil_usuario"]
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_operador_id_fkey"
            columns: ["operador_id"]
            isOneToOne: true
            referencedRelation: "operador_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_operador_id_fkey"
            columns: ["operador_id"]
            isOneToOne: true
            referencedRelation: "operadores"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      operadores: {
        Row: {
          acesso_financeiro: boolean | null
          ativo: boolean | null
          criado_em: string | null
          email: string | null
          escritorio_id: number | null
          id: number | null
          nome: string | null
          perfil: Database["public"]["Enums"]["perfil_usuario"] | null
          ultimo_acesso: string | null
          usuario: string | null
        }
        ComputedFields: never
        Insert: {
          acesso_financeiro?: boolean | null
          ativo?: boolean | null
          criado_em?: string | null
          email?: string | null
          escritorio_id?: number | null
          id?: number | null
          nome?: string | null
          perfil?: Database["public"]["Enums"]["perfil_usuario"] | null
          ultimo_acesso?: string | null
          usuario?: string | null
        }
        Update: {
          acesso_financeiro?: boolean | null
          ativo?: boolean | null
          criado_em?: string | null
          email?: string | null
          escritorio_id?: number | null
          id?: number | null
          nome?: string | null
          perfil?: Database["public"]["Enums"]["perfil_usuario"] | null
          ultimo_acesso?: string | null
          usuario?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "operador_profiles_escritorio_id_fkey"
            columns: ["escritorio_id"]
            isOneToOne: false
            referencedRelation: "escritorios"
            referencedColumns: ["id"]
          },
        ]
      }
      vw_boletos: {
        Row: {
          arquivo_pdf: string | null
          cliente_id: number | null
          cnpj: string | null
          cobranca_id: number | null
          competencia: string | null
          divergencia: string | null
          enviado_em: string | null
          escritorio_id: number | null
          gerado_em: string | null
          id: number | null
          nosso_numero: string | null
          pago_em: string | null
          razao_social: string | null
          situacao: string | null
          tarefa_enviar_id: number | null
          tarefa_gerar_id: number | null
          valor: number | null
          valor_pago: number | null
          vencimento: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "boletos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "boletos_escritorio_id_fkey"
            columns: ["escritorio_id"]
            isOneToOne: false
            referencedRelation: "escritorios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "boletos_tarefa_enviar_id_fkey"
            columns: ["tarefa_enviar_id"]
            isOneToOne: false
            referencedRelation: "tarefas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "boletos_tarefa_gerar_id_fkey"
            columns: ["tarefa_gerar_id"]
            isOneToOne: false
            referencedRelation: "tarefas"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      ef_join_office: { Args: Record<PropertyKey, never>; Returns: number }
      ef_office: { Args: Record<PropertyKey, never>; Returns: number }
      ef_sql: {
        Args: {
          dry_run?: boolean
          escritorio?: number
          operador?: number
          statements: Json
        }
        Returns: Json
      }
      esc: { Args: Record<PropertyKey, never>; Returns: number }
      excluir_boleto: { Args: { p_boleto: number }; Returns: boolean }
      excluir_cliente: { Args: { p_cliente: number }; Returns: undefined }
      excluir_cobranca: { Args: { p_cobranca: number }; Returns: undefined }
      excluir_rotina: { Args: { p_rotina: number }; Returns: undefined }
      gerar_tarefa_rotina: {
        Args: { forcar?: boolean; hoje?: string; p_rotina: number }
        Returns: number
      }
      gerar_tarefas: { Args: { hoje?: string }; Returns: number }
      marcar_atrasadas: { Args: { hoje?: string }; Returns: number }
      operador_atual: { Args: Record<PropertyKey, never>; Returns: number }
      proximo_prazo: {
        Args: {
          base: string
          r: Omit<
            Database["public"]["Tables"]["rotinas"]["Row"],
            Database["public"]["Tables"]["rotinas"]["ComputedFields"]
          >
        }
        Returns: string
      }
      vencimento_boleto: {
        Args: {
          prazo: string
          r: Omit<
            Database["public"]["Tables"]["rotinas"]["Row"],
            Database["public"]["Tables"]["rotinas"]["ComputedFields"]
          >
        }
        Returns: string
      }
    }
    Enums: {
      acao_financeira: "gerar_boleto" | "enviar_boleto"
      perfil_usuario: "gestor" | "operador"
      periodicidade:
        | "diaria"
        | "semanal"
        | "mensal"
        | "trimestral"
        | "anual"
        | "unica"
      status_tarefa:
        | "pendente"
        | "em_andamento"
        | "concluida"
        | "atrasada"
        | "cancelada"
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
      acao_financeira: ["gerar_boleto", "enviar_boleto"],
      perfil_usuario: ["gestor", "operador"],
      periodicidade: [
        "diaria",
        "semanal",
        "mensal",
        "trimestral",
        "anual",
        "unica",
      ],
      status_tarefa: [
        "pendente",
        "em_andamento",
        "concluida",
        "atrasada",
        "cancelada",
      ],
    },
  },
} as const
