-- The original app never exposed direct business table reads to browsers.
-- Keep all task/finance filtering in allowlisted server operations and deny raw API bypass.
DROP POLICY office_read ON operador_profiles;
CREATE POLICY profile_self ON operador_profiles FOR SELECT TO authenticated USING (auth_id=(select auth.uid()));
DROP POLICY office_read ON user_roles;
CREATE POLICY role_self ON user_roles FOR SELECT TO authenticated USING (operador_id in (select id from operador_profiles where auth_id=(select auth.uid())));
DROP POLICY office_read ON departamentos;
DROP POLICY office_read ON grupos;
DROP POLICY office_read ON clientes;
DROP POLICY office_read ON rotinas;
DROP POLICY office_read ON rotina_etapas;
DROP POLICY office_read ON tarefas;
DROP POLICY office_read ON tarefa_etapas;
DROP POLICY office_read ON historico_tarefas;
DROP POLICY office_read ON boletos;
DROP POLICY office_read ON conciliacao_boletos;
DROP POLICY office_read ON sn_calculos;
DROP POLICY office_read ON sn_tabelas;
REVOKE ALL ON operadores FROM authenticated;
REVOKE ALL ON vw_boletos FROM anon,authenticated;
CREATE FUNCTION ef_validate_office_links() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
DECLARE col text; dest text; val int; other int; rec jsonb:=to_jsonb(NEW);
BEGIN
FOR col,dest IN SELECT * FROM (VALUES('cliente_id','clientes'),('grupo_id','grupos'),('operador_padrao','operador_profiles'),('operador_id','operador_profiles'),('departamento_id','departamentos'),('criado_por','operador_profiles'),('conferida_por','operador_profiles'),('atualizado_por','operador_profiles')) x LOOP
IF rec ? col AND rec->>col IS NOT NULL THEN
val:=(rec->>col)::int;
EXECUTE format('SELECT escritorio_id FROM %I WHERE id=$1',dest) INTO other USING val;
IF other IS NULL OR other<>(rec->>'escritorio_id')::int THEN RAISE EXCEPTION 'Registro vinculado não pertence a este escritório'; END IF;
END IF;
END LOOP;
RETURN NEW;
END $$;
CREATE TRIGGER ef_client_links BEFORE INSERT OR UPDATE ON clientes FOR EACH ROW EXECUTE FUNCTION ef_validate_office_links();
CREATE TRIGGER ef_routine_links BEFORE INSERT OR UPDATE ON rotinas FOR EACH ROW EXECUTE FUNCTION ef_validate_office_links();
CREATE TRIGGER ef_task_links BEFORE INSERT OR UPDATE ON tarefas FOR EACH ROW EXECUTE FUNCTION ef_validate_office_links();
CREATE TRIGGER ef_bill_links BEFORE INSERT OR UPDATE ON boletos FOR EACH ROW EXECUTE FUNCTION ef_validate_office_links();
CREATE TRIGGER ef_calc_links BEFORE INSERT OR UPDATE ON sn_calculos FOR EACH ROW EXECUTE FUNCTION ef_validate_office_links();
CREATE OR REPLACE FUNCTION ef_join_office() RETURNS int LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE uid uuid:=auth.uid(); em text; nm text; op int; office int; total int;
BEGIN
IF uid IS NULL THEN RAISE EXCEPTION 'Sign in required'; END IF;
SELECT email,coalesce(raw_user_meta_data->>'name',split_part(email,'@',1)) INTO em,nm FROM auth.users WHERE id=uid AND email_confirmed_at IS NOT NULL;
IF em IS NULL THEN RAISE EXCEPTION 'Verify your email first'; END IF;
PERFORM pg_advisory_xact_lock(hashtext(lower(em)));
SELECT id INTO op FROM operador_profiles WHERE auth_id=uid;
IF op IS NOT NULL THEN RETURN op; END IF;
SELECT count(*) INTO total FROM operador_profiles WHERE lower(email)=lower(em);
IF total>1 THEN RAISE EXCEPTION 'Duplicate email requires owner review'; END IF;
IF total=1 THEN
UPDATE operador_profiles SET auth_id=uid WHERE lower(email)=lower(em) AND auth_id IS NULL AND ativo RETURNING id INTO op;
IF op IS NULL THEN RAISE EXCEPTION 'Account requires owner review'; END IF;
RETURN op;
END IF;
INSERT INTO escritorios(nome,slug) VALUES('Meu escritório',uid::text) RETURNING id INTO office;
INSERT INTO operador_profiles(escritorio_id,nome,email,usuario,auth_id,acesso_financeiro) VALUES(office,nm,em,uid::text,uid,true) RETURNING id INTO op;
INSERT INTO user_roles VALUES(op,'gestor');
INSERT INTO departamentos(escritorio_id,nome,restrito_gestor) VALUES(office,'FISCAL',false),(office,'CONTÁBIL',false),(office,'PESSOAL',false),(office,'FINANCEIRO',true);
RETURN op;
END $$;
REVOKE ALL ON FUNCTION ef_validate_office_links() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION ef_validate_office_links() TO service_role;
DROP INDEX ef_historico_tarefas_tarefa_id_idx;
