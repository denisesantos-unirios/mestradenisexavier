DROP POLICY IF EXISTS "Ferramentas acesso aberto" ON public.ferramentas_dados;

CREATE POLICY "Usuários leem próprios dados de ferramentas"
ON public.ferramentas_dados
FOR SELECT
TO authenticated
USING (user_id = (select auth.uid()));

CREATE POLICY "Usuários criam próprios dados de ferramentas"
ON public.ferramentas_dados
FOR INSERT
TO authenticated
WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Usuários editam próprios dados de ferramentas"
ON public.ferramentas_dados
FOR UPDATE
TO authenticated
USING (user_id = (select auth.uid()))
WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Usuários excluem próprios dados de ferramentas"
ON public.ferramentas_dados
FOR DELETE
TO authenticated
USING (user_id = (select auth.uid()));

REVOKE ALL ON public.ferramentas_dados FROM anon;

DROP POLICY IF EXISTS "Sessões públicas leitura" ON public.nuvem_sessoes;
DROP POLICY IF EXISTS "Sessões públicas criação" ON public.nuvem_sessoes;
DROP POLICY IF EXISTS "Sessões públicas edição" ON public.nuvem_sessoes;
DROP POLICY IF EXISTS "Sessões públicas exclusão" ON public.nuvem_sessoes;

CREATE POLICY "Visitantes leem sessões ativas"
ON public.nuvem_sessoes
FOR SELECT
TO anon
USING (ativa = true);

CREATE POLICY "Professores e criadores leem sessões"
ON public.nuvem_sessoes
FOR SELECT
TO authenticated
USING (
  ativa = true
  OR criado_por = (select auth.uid())
  OR (select public.has_role((select auth.uid()), 'professor'::public.app_role))
);

CREATE POLICY "Professores criam sessões"
ON public.nuvem_sessoes
FOR INSERT
TO authenticated
WITH CHECK (
  criado_por = (select auth.uid())
  AND (select public.has_role((select auth.uid()), 'professor'::public.app_role))
);

CREATE POLICY "Professores e criadores editam sessões"
ON public.nuvem_sessoes
FOR UPDATE
TO authenticated
USING (
  criado_por = (select auth.uid())
  OR (select public.has_role((select auth.uid()), 'professor'::public.app_role))
)
WITH CHECK (
  criado_por = (select auth.uid())
  OR (select public.has_role((select auth.uid()), 'professor'::public.app_role))
);

CREATE POLICY "Professores e criadores excluem sessões"
ON public.nuvem_sessoes
FOR DELETE
TO authenticated
USING (
  criado_por = (select auth.uid())
  OR (select public.has_role((select auth.uid()), 'professor'::public.app_role))
);

REVOKE INSERT, UPDATE, DELETE ON public.nuvem_sessoes FROM anon;

DROP POLICY IF EXISTS "Qualquer um pode ver palavras" ON public.nuvem_palavras;
DROP POLICY IF EXISTS "Palavras exclusão aberta" ON public.nuvem_palavras;

CREATE POLICY "Visitantes leem palavras de sessões ativas"
ON public.nuvem_palavras
FOR SELECT
TO anon
USING (
  EXISTS (
    SELECT 1
    FROM public.nuvem_sessoes s
    WHERE s.id = nuvem_palavras.sessao_id
      AND s.ativa = true
  )
);

CREATE POLICY "Professores e criadores leem palavras"
ON public.nuvem_palavras
FOR SELECT
TO authenticated
USING (
  (select public.has_role((select auth.uid()), 'professor'::public.app_role))
  OR EXISTS (
    SELECT 1
    FROM public.nuvem_sessoes s
    WHERE s.id = nuvem_palavras.sessao_id
      AND (s.ativa = true OR s.criado_por = (select auth.uid()))
  )
);

CREATE POLICY "Professores excluem palavras"
ON public.nuvem_palavras
FOR DELETE
TO authenticated
USING ((select public.has_role((select auth.uid()), 'professor'::public.app_role)));

REVOKE DELETE ON public.nuvem_palavras FROM anon;