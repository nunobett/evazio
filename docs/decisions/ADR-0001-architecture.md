# ADR-0001 — Static application

Adopted for +1 and +3. Serve native modules and relative URLs from the repository root to support a Pages subdirectory without a build step. Keep time calculations independent of rendering. Use one versioned offline cache per scope. This requires a cache key change on every release and closing old tabs before activation.
