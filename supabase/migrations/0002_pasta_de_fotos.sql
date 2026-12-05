-- AUVIDA - cria a pasta pública "fotos" (só imagens, até 5 MB). Rode no SQL Editor do Supabase.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
-- Leitura pública das fotos é automática (pasta pública). Só o servidor consegue enviar/apagar.
