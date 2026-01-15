-- Seed data para Supabase SaaS Starter Kit
-- Popula a tabela de accounts e configurações iniciais

-- Inserir contas de exemplo
insert into public.accounts (id, name, email, created_at, updated_at, picture_url, public_data)
values
  ('11111111-1111-1111-1111-111111111111', 'Conta Pessoal Exemplo', 'pessoal@example.com', now(), now(), 'https://randomuser.me/api/portraits/men/1.jpg', '{"tipo": "pessoal"}'),
  ('22222222-2222-2222-2222-222222222222', 'Conta Equipe Exemplo', 'equipe@example.com', now(), now(), 'https://randomuser.me/api/portraits/women/2.jpg', '{"tipo": "equipe"}');

-- Inserir bucket de storage se não existir
insert into storage.buckets (id, name, public)
select 'account_image', 'account_image', true
where not exists (select 1 from storage.buckets where id = 'account_image');

-- Inserir objeto de storage de exemplo
insert into storage.objects (bucket_id, name, owner, created_at, updated_at)
values ('account_image', '11111111-1111-1111-1111-111111111111.jpg', '11111111-1111-1111-1111-111111111111', now(), now());

-- Comentários: ajuste os dados conforme necessário para o ambiente de desenvolvimento.