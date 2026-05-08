-- seed a dev capture token (only applied to local dev via supabase db reset)
insert into capture_tokens (token, label) values ('dev-token-local', 'local dev');
