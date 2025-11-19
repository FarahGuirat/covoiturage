-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : lun. 12 mai 2025 à 00:03
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `teasyride`
--

-- --------------------------------------------------------

--
-- Structure de la table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `message` text NOT NULL,
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `password_resets`
--

CREATE TABLE `password_resets` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `token` varchar(100) NOT NULL,
  `expires_at` datetime NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `reservations`
--

CREATE TABLE `reservations` (
  `id` int(11) NOT NULL,
  `ride_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `seats_reserved` int(11) NOT NULL,
  `status` enum('pending','confirmed','cancelled') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `passenger_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `reviews`
--

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL,
  `ride_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `rating` int(11) DEFAULT NULL CHECK (`rating` between 1 and 5),
  `comment` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `reviewer_id` int(11) NOT NULL,
  `reviewed_user_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `rides`
--

CREATE TABLE `rides` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `start_location` varchar(255) NOT NULL,
  `end_location` varchar(255) NOT NULL,
  `ride_date` date NOT NULL,
  `ride_time` time NOT NULL,
  `seats_available` int(11) NOT NULL,
  `price_per_seat` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `ride_preference_categories`
--

CREATE TABLE `ride_preference_categories` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `is_required` tinyint(1) DEFAULT 0,
  `max_selections` int(11) DEFAULT 5
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `ride_preference_categories`
--

INSERT INTO `ride_preference_categories` (`id`, `name`, `is_required`, `max_selections`) VALUES
(1, 'Ride Behavior', 1, 5),
(2, 'Vehicle Preferences', 1, 5),
(3, 'Driver Preferences', 0, 5),
(4, 'Comfort & Amenities', 0, 5);

-- --------------------------------------------------------

--
-- Structure de la table `ride_preference_options`
--

CREATE TABLE `ride_preference_options` (
  `id` int(11) NOT NULL,
  `category_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `db_column` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `ride_preference_options`
--

INSERT INTO `ride_preference_options` (`id`, `category_id`, `name`, `db_column`) VALUES
(1, 1, 'No smoking in the car', 'no_smoking'),
(2, 1, 'No music or radio', 'no_music'),
(3, 1, 'Limited conversation', 'limited_conversation'),
(4, 1, 'Complete silence during ride', 'complete_silence'),
(5, 1, 'No phone use while driving', 'no_phone_while_driving'),
(6, 1, 'No strong perfumes', NULL),
(7, 1, 'No eating in the car', NULL),
(8, 1, 'No drinks except water', NULL),
(9, 1, 'Minimal stops during trip', NULL),
(10, 1, 'AC must be available', NULL),
(11, 2, 'Recent vehicle (<5 years)', 'recent_vehicle'),
(12, 2, 'Spacious vehicle', 'spacious_vehicle'),
(13, 2, 'Leather seats', 'leather_seats'),
(14, 2, 'Sunroof available', NULL),
(15, 2, 'Heated seats', NULL),
(16, 2, 'Cruise control', NULL),
(17, 2, 'Rearview camera', NULL),
(18, 2, 'Built-in GPS', NULL),
(19, 2, 'USB charger', NULL),
(20, 2, 'Large trunk space', NULL),
(21, 3, 'Experienced driver (5+ years)', 'experienced_driver'),
(22, 3, 'Non-smoking driver', NULL),
(23, 3, 'Punctual driver', 'punctual_driver'),
(24, 3, 'Calm driver', 'calm_driver'),
(25, 3, 'Eco-friendly driving', NULL),
(26, 3, 'Max 110km/h on highway', NULL),
(27, 3, 'Professional driver', NULL),
(28, 3, 'Driver speaks English', NULL),
(29, 3, 'Driver with verified reviews', NULL),
(30, 3, 'Driver with 4+ star rating', NULL),
(31, 4, 'Adjustable seats', NULL),
(32, 4, 'Extra legroom', NULL),
(33, 4, 'Front seat only', NULL),
(34, 4, 'Easy door access', NULL),
(35, 4, 'Tinted windows', NULL),
(36, 4, 'Neck pillow available', NULL),
(37, 4, 'Blanket available', NULL),
(38, 4, 'Bottled water provided', NULL),
(39, 4, 'Power outlet available', 'power_outlet'),
(40, 4, 'WiFi available', 'wifi_available');

-- --------------------------------------------------------

--
-- Structure de la table `sent_emails`
--

CREATE TABLE `sent_emails` (
  `id` int(11) NOT NULL,
  `sender_id` int(11) NOT NULL,
  `recipient_email` varchar(255) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `sent_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `nom` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `motDePasse` varchar(255) NOT NULL,
  `rôle` varchar(50) NOT NULL,
  `security_question` varchar(255) DEFAULT NULL,
  `security_answer` varchar(255) DEFAULT NULL,
  `reset_token` varchar(64) DEFAULT NULL,
  `token_expiry` datetime DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `has_completed_preferences` tinyint(1) DEFAULT 0,
  `profile_photo` varchar(255) DEFAULT 'https://randomuser.me/api/portraits/men/32.jpg',
  `rating` float DEFAULT 4.8,
  `joined_date` date DEFAULT '2023-01-15'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `nom`, `email`, `motDePasse`, `rôle`, `security_question`, `security_answer`, `reset_token`, `token_expiry`, `is_active`, `created_at`, `updated_at`, `has_completed_preferences`, `profile_photo`, `rating`, `joined_date`) VALUES
(3, 'sondes', 'sondesdabboussi225@gmail.com', '$2y$10$X.R4TWUDLYm.w4lvF2bJquVBYARzdzKvja.tROh7Zt9EUUouF03C2', 'USER', 'my mom name', 'samira', NULL, NULL, 1, '2025-05-03 23:46:32', '2025-05-11 11:45:09', 0, 'https://randomuser.me/api/portraits/men/32.jpg', 4.8, '2023-01-15'),
(4, 'salma', 'salma@gmail.com', '$2y$12$S2eOoytGpstYB9GO7FcbDeYVcGu2gxXAOZDnm9exnql0U.52ForDO', 'USER', 'my mom name', 'salma', NULL, NULL, 1, '2025-05-04 00:30:24', '2025-05-04 00:30:24', 0, 'https://randomuser.me/api/portraits/men/32.jpg', 4.8, '2023-01-15'),
(5, 'salma', 'salma@gmail.co', '$2y$12$bDNXB9RXXintxLwOQ.0gjOjjYKCVpZ08Ni7ul1p2hd0RUsQkoUe4O', 'USER', 'my mom name', 'salma', NULL, NULL, 1, '2025-05-06 13:44:10', '2025-05-06 13:44:10', 0, 'https://randomuser.me/api/portraits/men/32.jpg', 4.8, '2023-01-15'),
(6, 'salma@gmail.com', 'sondesdabboussi225@gmail.co', '$2y$12$pav8vjZaGWMq.5BDbGUtCOH/dGktSU02kyQzPgYjf/F2jy4OdkJnO', 'USER', 'my mom name', 'salma', NULL, NULL, 1, '2025-05-07 23:29:19', '2025-05-07 23:29:19', 0, 'https://randomuser.me/api/portraits/men/32.jpg', 4.8, '2023-01-15'),
(7, 'sal', 'salma@gmail.c', '$2y$12$7QOZNec5tf55jbkA04xqSeJ.EEEB2M3L2/YEOo2R5HRQsLN4KfyTm', 'USER', 'my mom name', 'salma', NULL, NULL, 1, '2025-05-07 23:48:09', '2025-05-07 23:48:09', 0, 'https://randomuser.me/api/portraits/men/32.jpg', 4.8, '2023-01-15'),
(8, 'salma@gmail.com', 'salma@gmail.x', '$2y$12$KFvQ6sKq0HR6nwXciA8.nuMOZUl/FH4zMnpfQ1eYE7Da/iWs0A6na', 'USER', 'my mom name', 'salma', NULL, NULL, 1, '2025-05-10 19:50:17', '2025-05-10 19:50:17', 0, 'https://randomuser.me/api/portraits/men/32.jpg', 4.8, '2023-01-15'),
(9, 'mariem', 'salma@gmail.k', '$2y$12$.7z6o927w28.wbcgn0fVOeEKaa.ps7dn9lZr5XVt6WldRW7cIlZkm', 'USER', 'my mom name', 'salma', NULL, NULL, 1, '2025-05-10 19:51:35', '2025-05-10 19:51:35', 0, 'https://randomuser.me/api/portraits/men/32.jpg', 4.8, '2023-01-15'),
(10, 'mariem', 'salma@gmail.d', '$2y$12$bYOmzfEAUG4v57CWWBAUy.DrcJtF2SR5JbF1sipKnQOYz3sSVwm72', 'USER', 'my mom name', 'salma', NULL, NULL, 1, '2025-05-10 20:29:20', '2025-05-10 20:29:20', 0, 'https://randomuser.me/api/portraits/men/32.jpg', 4.8, '2023-01-15'),
(11, 'salma@gmail.com', 'salma@gmail.f', '$2y$12$zjAvrpIGVn9xTXyqqSkfhuUcFOijSdXgDr3hzwpeUUmGfmzmt41CG', 'USER', 'my mom name', 'samira', NULL, NULL, 1, '2025-05-10 21:33:12', '2025-05-10 22:00:28', 1, 'https://randomuser.me/api/portraits/men/32.jpg', 4.8, '2023-01-15'),
(12, 'Mohamed Ben Ali', 'mohamed@gmail.com', '$2y$10$6tWByLW7vFl7R5htR/S3/uSkyXha7/lLSAGDTtEP2XSwOqaSwSV8i', 'CAR_OWNER', 'my birth date', '11november', NULL, NULL, 1, '2025-05-11 14:14:21', '2025-05-11 18:14:45', 1, 'https://randomuser.me/api/portraits/men/32.jpg', 4.8, '2023-01-15'),
(13, 'abir', 'abirhedhili5@gmail.com', '$2y$12$HrjcIA/CadWZzi48kjstgOpyEv/dq5PGVuuFDNZEebrdmKrIgR1rm', 'CAR_OWNER', 'my marriage date', '22aout', NULL, NULL, 1, '2025-05-11 19:21:51', '2025-05-11 19:21:59', 1, 'https://randomuser.me/api/portraits/men/32.jpg', 4.8, '2023-01-15');

-- --------------------------------------------------------

--
-- Structure de la table `user_ride_preferences`
--

CREATE TABLE `user_ride_preferences` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `user_ride_preferences`
--

INSERT INTO `user_ride_preferences` (`id`, `user_id`, `created_at`, `updated_at`) VALUES
(1, 7, '2025-05-08 00:17:47', '2025-05-08 00:17:47'),
(2, 7, '2025-05-08 01:43:48', '2025-05-08 01:43:48'),
(3, 9, '2025-05-10 19:54:56', '2025-05-10 19:54:56'),
(4, 9, '2025-05-10 20:08:37', '2025-05-10 20:08:37'),
(5, 11, '2025-05-10 22:00:28', '2025-05-10 22:00:28'),
(6, 11, '2025-05-10 22:01:42', '2025-05-10 22:01:42'),
(7, 11, '2025-05-10 22:05:09', '2025-05-10 22:05:09'),
(8, 11, '2025-05-10 22:12:06', '2025-05-10 22:12:06'),
(9, 11, '2025-05-10 22:16:26', '2025-05-10 22:16:26'),
(10, 11, '2025-05-10 22:19:32', '2025-05-10 22:19:32'),
(11, 11, '2025-05-10 22:28:43', '2025-05-10 22:28:43'),
(12, 11, '2025-05-10 22:31:46', '2025-05-10 22:31:46'),
(13, 11, '2025-05-10 22:33:36', '2025-05-10 22:33:36'),
(14, 11, '2025-05-10 22:35:13', '2025-05-10 22:35:13'),
(15, 11, '2025-05-10 22:35:13', '2025-05-10 22:35:13'),
(16, 11, '2025-05-10 22:35:24', '2025-05-10 22:35:24'),
(17, 11, '2025-05-10 22:35:24', '2025-05-10 22:35:24'),
(18, 11, '2025-05-10 22:35:32', '2025-05-10 22:35:32'),
(19, 11, '2025-05-10 22:35:32', '2025-05-10 22:35:32'),
(20, 11, '2025-05-10 22:37:17', '2025-05-10 22:37:17'),
(21, 11, '2025-05-10 22:37:36', '2025-05-10 22:37:36'),
(22, 11, '2025-05-10 22:37:46', '2025-05-10 22:37:46'),
(23, 12, '2025-05-11 14:14:32', '2025-05-11 14:14:32'),
(24, 12, '2025-05-11 17:50:19', '2025-05-11 17:50:19'),
(25, 12, '2025-05-11 17:51:02', '2025-05-11 17:51:02'),
(26, 12, '2025-05-11 17:52:40', '2025-05-11 17:52:40'),
(27, 13, '2025-05-11 19:21:59', '2025-05-11 19:21:59'),
(28, 13, '2025-05-11 19:22:23', '2025-05-11 19:22:23');

-- --------------------------------------------------------

--
-- Structure de la table `user_ride_preference_selections`
--

CREATE TABLE `user_ride_preference_selections` (
  `id` int(11) NOT NULL,
  `user_ride_preference_id` int(11) NOT NULL,
  `option_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_notifications_user_id` (`user_id`);

--
-- Index pour la table `password_resets`
--
ALTER TABLE `password_resets`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `reservations`
--
ALTER TABLE `reservations`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ride_id` (`ride_id`,`passenger_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `fk_reservations_passenger_id` (`passenger_id`);

--
-- Index pour la table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `fk_reviews_ride_id` (`ride_id`),
  ADD KEY `fk_reviews_reviewer_id` (`reviewer_id`),
  ADD KEY `fk_reviews_reviewed_user_id` (`reviewed_user_id`);

--
-- Index pour la table `rides`
--
ALTER TABLE `rides`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `ride_preference_categories`
--
ALTER TABLE `ride_preference_categories`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `ride_preference_options`
--
ALTER TABLE `ride_preference_options`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`);

--
-- Index pour la table `sent_emails`
--
ALTER TABLE `sent_emails`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sender_id` (`sender_id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Index pour la table `user_ride_preferences`
--
ALTER TABLE `user_ride_preferences`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `user_ride_preference_selections`
--
ALTER TABLE `user_ride_preference_selections`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `user_ride_preference_id` (`user_ride_preference_id`,`option_id`),
  ADD KEY `option_id` (`option_id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `password_resets`
--
ALTER TABLE `password_resets`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `reservations`
--
ALTER TABLE `reservations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `rides`
--
ALTER TABLE `rides`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `ride_preference_categories`
--
ALTER TABLE `ride_preference_categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `ride_preference_options`
--
ALTER TABLE `ride_preference_options`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=53;

--
-- AUTO_INCREMENT pour la table `sent_emails`
--
ALTER TABLE `sent_emails`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT pour la table `user_ride_preferences`
--
ALTER TABLE `user_ride_preferences`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT pour la table `user_ride_preference_selections`
--
ALTER TABLE `user_ride_preference_selections`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `fk_notifications_user_id` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `password_resets`
--
ALTER TABLE `password_resets`
  ADD CONSTRAINT `password_resets_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `reservations`
--
ALTER TABLE `reservations`
  ADD CONSTRAINT `fk_reservations_passenger_id` FOREIGN KEY (`passenger_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_reservations_ride_id` FOREIGN KEY (`ride_id`) REFERENCES `rides` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reservations_ibfk_1` FOREIGN KEY (`ride_id`) REFERENCES `rides` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reservations_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `fk_reviews_reviewed_user_id` FOREIGN KEY (`reviewed_user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_reviews_reviewer_id` FOREIGN KEY (`reviewer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_reviews_ride_id` FOREIGN KEY (`ride_id`) REFERENCES `rides` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`ride_id`) REFERENCES `rides` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `rides`
--
ALTER TABLE `rides`
  ADD CONSTRAINT `rides_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `ride_preference_options`
--
ALTER TABLE `ride_preference_options`
  ADD CONSTRAINT `ride_preference_options_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `ride_preference_categories` (`id`);

--
-- Contraintes pour la table `sent_emails`
--
ALTER TABLE `sent_emails`
  ADD CONSTRAINT `sent_emails_ibfk_1` FOREIGN KEY (`sender_id`) REFERENCES `users` (`id`);

--
-- Contraintes pour la table `user_ride_preferences`
--
ALTER TABLE `user_ride_preferences`
  ADD CONSTRAINT `user_ride_preferences_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `user_ride_preference_selections`
--
ALTER TABLE `user_ride_preference_selections`
  ADD CONSTRAINT `user_ride_preference_selections_ibfk_1` FOREIGN KEY (`user_ride_preference_id`) REFERENCES `user_ride_preferences` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `user_ride_preference_selections_ibfk_2` FOREIGN KEY (`option_id`) REFERENCES `ride_preference_options` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
