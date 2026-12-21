-- Granular per-member staff permissions & role-scoped invitations (TouchDesk pattern).
-- Allows the Admin to invite staff with an intended role + exact module permissions,
-- and toggle permissions per member without exposing unnecessary modules by default.

alter table client_role
  add column if not exists permissions jsonb not null default '{}'::jsonb;

alter table staff_invite
  add column if not exists intended_role text not null default 'staff',
  add column if not exists permissions jsonb not null default '{}'::jsonb;
