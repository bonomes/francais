# sql/ — historique du schéma Supabase (projet « Bravo »)

Chaque fichier est une migration, nommée `AAAAMMJJHHMMSS_nom.sql` comme dans la base
(`supabase_migrations.schema_migrations`). La base reste la source de vérité ; ce dossier en est la copie versionnée.

## Récupérer les migrations plus anciennes (23 migrations, d'août à décembre 2026)
Avec le CLI Supabase, depuis la racine du dépôt :

    supabase login
    supabase link --project-ref ehdaoljriwalakofitui
    supabase db pull

Le CLI crée les fichiers dans `supabase/migrations/`, avec le texte exact enregistré dans la base.
Tu peux ensuite les copier ici ou garder ce dossier-là à la place.

## Sauvegarde des données (à faire de temps en temps)
    supabase db dump -f sauvegarde-schema.sql
    supabase db dump --data-only -f sauvegarde-donnees.sql

## Règle d'or
Chaque changement de schéma : un nouveau fichier ici, avec la date du jour, avant ou juste après l'avoir appliqué.
