# Anaesthetic Logbook

A phone-first, offline anaesthetic logbook. This repo holds the app only: it contains no cases.

- Cases are stored on the device and, if connected in the Backup tab, in a CSV file in a private GitHub repo. With encryption turned on (Backup tab), that file and backup files are encrypted on the phone with AES-256-GCM using a key derived from your passphrase (PBKDF2-SHA256, 600,000 rounds). The passphrase is never stored or sent.
- Backup tab: GitHub sync, save a backup file, restore from a CSV.
- To publish: Settings > Pages > Deploy from a branch > main, root folder.
