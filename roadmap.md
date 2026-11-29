# Roadmap

- [x] Replace `dinesh8998/Portfolio` main branch with this project's site code (user chose "Overwrite Portfolio's main" on 29 Nov 2026)
  - [x] Push site code files through the GitHub API (new tree, no base tree = old files removed)
  - [x] Create the commit on main
  - [x] Verify every pushed file byte-for-byte against the local copy (raw.githubusercontent + sha256, App.css via blob sha1 since raw served a cached copy), repair the one mismatch
  - [ ] Tell the user what is on main now and what was not copied
