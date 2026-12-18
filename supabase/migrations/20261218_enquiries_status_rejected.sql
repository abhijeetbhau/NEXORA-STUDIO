-- ==============================================================================
-- NEXORA STUDIO: UPDATE ENQUIRIES STATUS CONSTRAINT (ADD 'rejected')
-- Date: 2026-12-18
-- ==============================================================================

ALTER TABLE public.enquiries
  DROP CONSTRAINT IF EXISTS enquiries_status_check;

ALTER TABLE public.enquiries
  ADD CONSTRAINT enquiries_status_check
  CHECK (status IN ('new', 'contacted', 'in_discussion', 'converted', 'rejected', 'archived'));
