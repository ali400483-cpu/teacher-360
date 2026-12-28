-- Teacher-360 library display hotfix: collapse verified duplicate primary science labels.
-- Retains exact private catalog, RLS, resource identifiers, uploads, and lesson schedules.
-- A real separately registered resource is never hidden.
create or replace function public.t360_library_catalog()
returns table(subject_name text, grade_key text, can_upload boolean)
language sql stable security invoker set search_path = ''
as $function$
  with catalog as materialized (
    select * from t360_library_private.catalog()
  )
  select c.subject_name, c.grade_key, c.can_upload
  from catalog c
  where not (
    c.subject_name = 'علوم'
    and c.grade_key in ('4إب','5إب','6إب')
    and exists (
      select 1 from catalog canonical
      where canonical.subject_name = 'العلوم'
        and canonical.grade_key = c.grade_key
    )
    and not exists (
      select 1 from public.t360_library_resources r
      where r.subject_name = c.subject_name and r.grade_key = c.grade_key
    )
  );
$function$;

-- Rollback (catalog display only):
-- create or replace function public.t360_library_catalog()
-- returns table(subject_name text,grade_key text,can_upload boolean)
-- language sql stable security invoker set search_path = ''
-- as $$ select * from t360_library_private.catalog(); $$;
