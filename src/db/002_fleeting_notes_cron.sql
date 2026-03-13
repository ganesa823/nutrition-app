-- ============================================================
-- Fleeting Notes Auto-Archive
-- Supabase Edge Function / pg_cron で日次実行
-- ============================================================

-- is_fleeting=true またはリソース未紐付けのノートで、
-- 30日間更新がないものを自動的にArchivedに変更

UPDATE notes
SET status = 'archived',
    updated_at = now()
WHERE status != 'archived'
  AND (
    is_fleeting = true
    OR id NOT IN (SELECT note_id FROM note_resources)
  )
  AND updated_at < now() - INTERVAL '30 days';
