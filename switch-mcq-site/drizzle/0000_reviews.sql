CREATE TABLE `reviews` (
  `id` text PRIMARY KEY NOT NULL,
  `score` real,
  `note` text NOT NULL DEFAULT '',
  `updated_at` text NOT NULL DEFAULT CURRENT_TIMESTAMP
);
