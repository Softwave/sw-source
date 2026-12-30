# sw-source
Source folder for my new website

## Adding a program

Create `programs/<name>.md`. It gets a page at `/programs/<name>/` and is listed on `/programs/` automatically.
Only `title`, `description` and `links` are needed; the other fields are left out if missing.

```yaml
---
title: My Program
description: One line about what it does.
year: 2026
version: "1.0"
status: archived           # active, finished or archived
platforms: [Windows, Linux]
language: C
requires: SDL2
license: MIT
links:
  - label: Download
    url: https://example.com/my-program-1.0.zip
    icon: disc3.gif        # optional, from img/gif
---

Optional notes, screenshots, build instructions.
```
