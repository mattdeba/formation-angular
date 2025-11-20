/**
 * Identifiant unique pour un item au sein d'une collection.
 *
 * Peut être un `number` ou une `string`. Utilisé pour identifier
 * de manière univoque les objets côté client ou serveur.
 *
 * ## Exemple
 * ```ts
 * const userId: UniqueId = 123;
 * const productId: UniqueId = "prod-456";
 * ```
 */
export type UniqueId = number | string;

/**
 * Chaîne de caractères de longueur variable.
 *
 * Représente du texte libre dont la taille n'est pas limitée.
 * Utilisé pour les descriptions, commentaires, notes, etc.
 *
 * ## Exemple
 * ```ts
 * const description: LongText = "Ceci est un texte long qui peut contenir plusieurs phrases.";
 * ```
 */
export type LongText = string;

/**
 * Chaîne de caractères de longueur maximale de 15 caractères.
 *
 * Utilisé pour des identifiants courts, des codes, des tags ou des abréviations.
 * ⚠️ La contrainte de longueur doit être respectée côté validation applicative,
 * TypeScript ne peut pas l’imposer à ce niveau.
 *
 * ## Exemple
 * ```ts
 * const username: ShortText = "Alice123";
 * ```
 */
export type ShortText = string;

/**
 * Chaîne de caractères représentant une URL d'image valide.
 *
 * Doit commencer par `https://` ou `http://` et se terminer par `.png` ou `.jpg`.
 * Utilisé pour référencer des images dans l'application.
 *
 * ## Exemple
 * ```ts
 * const avatar: ImageUrl = "https://example.com/images/avatar.png";
 * ```
 */
export type ImageUrl = `${'https://' | 'http://'}${string}/${string}.${'png' | 'jpg'}`;

/**
 * Adresse email générique valide.
 *
 * Représente une adresse au format `${utilisateur}@${domaine}.${extension}`.
 * L'extension est limitée ici à `fr` ou `com`.
 *
 * ⚠️ Les règles de validation complètes des emails (caractères spéciaux, sous-domaines, etc.) 
 * doivent être gérées via une validation applicative ou regex, TypeScript ne peut pas tout vérifier.
 *
 * ## Exemple
 * ```ts
 * const contact: Email = "alice@example.com";
 * const contactFR: Email = "bob@entreprise.fr";
 * ```
 */
export type Email = `${string}@${string}.${'fr' | 'com'}`;
