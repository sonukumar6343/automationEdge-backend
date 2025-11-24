-- Create composite index for user and timestamp (for paginated queries)
CREATE INDEX idx_generations_user_created ON generations(user_id, created_at DESC);

-- Create index on language_id for filtering
CREATE INDEX idx_generations_language ON generations(language_id);

-- Create index on created_at for sorting
CREATE INDEX idx_generations_created_at ON generations(created_at DESC);