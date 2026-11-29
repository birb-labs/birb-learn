CREATE TABLE `question_hint_translations` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`hint_id` integer NOT NULL,
	`locale` text NOT NULL,
	`text_mdx` text NOT NULL,
	FOREIGN KEY (`hint_id`) REFERENCES `question_hints`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `question_hint_translations_hint_id_locale_unique` ON `question_hint_translations` (`hint_id`,`locale`);--> statement-breakpoint
CREATE TABLE `question_hints` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`question_id` integer NOT NULL,
	`level` integer NOT NULL,
	FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "question_hints_level_range" CHECK("question_hints"."level" between 1 and 3)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `question_hints_question_id_level_unique` ON `question_hints` (`question_id`,`level`);--> statement-breakpoint
CREATE TABLE `question_lessons` (
	`question_id` integer NOT NULL,
	`lesson_id` integer NOT NULL,
	PRIMARY KEY(`question_id`, `lesson_id`),
	FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`lesson_id`) REFERENCES `lessons`(`id`) ON UPDATE no action ON DELETE no action
);
