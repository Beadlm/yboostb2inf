CREATE DATABASE IF NOT EXISTS clubsite
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE clubsite;


CREATE TABLE IF NOT EXISTS comptes (
  id                INT UNSIGNED NOT NULL AUTO_INCREMENT,
  email             VARCHAR(190) NOT NULL,
  mot_de_passe_hash VARCHAR(255) NOT NULL,
  prenom            VARCHAR(80)  NOT NULL,
  nom               VARCHAR(80)  NOT NULL,
  cree_le           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_comptes_email (email)
) ENGINE=InnoDB;


CREATE TABLE IF NOT EXISTS sites (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  compte_id       INT UNSIGNED NOT NULL,
  slug            VARCHAR(80)  NOT NULL,


  style           TINYINT UNSIGNED NOT NULL DEFAULT 1,
  variante        TINYINT UNSIGNED NOT NULL DEFAULT 1,
  couleur1        CHAR(7) NOT NULL DEFAULT '#1E3A8A',
  couleur2        CHAR(7) NOT NULL DEFAULT '#F59E0B',


  nom_club        VARCHAR(120) NOT NULL,
  sport           VARCHAR(60)  NOT NULL,
  slogan          VARCHAR(160) NULL,
  description     TEXT NULL,
  annee_fondation SMALLINT UNSIGNED NULL,
  logo_url        VARCHAR(500) NULL,
  banniere_url    VARCHAR(500) NULL,


  adresse         VARCHAR(200) NULL,
  code_postal     VARCHAR(10)  NULL,
  ville           VARCHAR(100) NULL,
  email_contact   VARCHAR(190) NULL,
  telephone       VARCHAR(30)  NULL,
  reseaux         JSON NOT NULL DEFAULT (JSON_OBJECT()),


  actualites      JSON NOT NULL DEFAULT (JSON_ARRAY()),
  equipes         JSON NOT NULL DEFAULT (JSON_ARRAY()),
  joueurs         JSON NOT NULL DEFAULT (JSON_ARRAY()),
  staff           JSON NOT NULL DEFAULT (JSON_ARRAY()),
  evenements      JSON NOT NULL DEFAULT (JSON_ARRAY()),
  galeries        JSON NOT NULL DEFAULT (JSON_ARRAY()),
  partenaires     JSON NOT NULL DEFAULT (JSON_ARRAY()),

  cree_le         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  modifie_le      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_sites_slug (slug),
  CONSTRAINT fk_sites_compte FOREIGN KEY (compte_id)
    REFERENCES comptes (id) ON DELETE CASCADE,
  CONSTRAINT ck_style    CHECK (style BETWEEN 1 AND 10),
  CONSTRAINT ck_variante CHECK (variante BETWEEN 1 AND 3),
  CONSTRAINT ck_couleur1 CHECK (couleur1 REGEXP '^#[0-9A-Fa-f]{6}$'),
  CONSTRAINT ck_couleur2 CHECK (couleur2 REGEXP '^#[0-9A-Fa-f]{6}$'),
  CONSTRAINT ck_reseaux     CHECK (JSON_TYPE(reseaux) = 'OBJECT'),
  CONSTRAINT ck_actualites  CHECK (JSON_TYPE(actualites) = 'ARRAY'),
  CONSTRAINT ck_equipes     CHECK (JSON_TYPE(equipes) = 'ARRAY'),
  CONSTRAINT ck_joueurs     CHECK (JSON_TYPE(joueurs) = 'ARRAY'),
  CONSTRAINT ck_staff       CHECK (JSON_TYPE(staff) = 'ARRAY'),
  CONSTRAINT ck_evenements  CHECK (JSON_TYPE(evenements) = 'ARRAY'),
  CONSTRAINT ck_galeries    CHECK (JSON_TYPE(galeries) = 'ARRAY'),
  CONSTRAINT ck_partenaires CHECK (JSON_TYPE(partenaires) = 'ARRAY')
) ENGINE=InnoDB;
