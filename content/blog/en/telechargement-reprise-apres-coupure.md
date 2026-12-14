---
title: "Download without fear: resume after a cut"
description: "4 MB chunks, a light ping and a final size check: how Scribe resumes a download where it stopped."
date: December 13, 2026
category: Guide
---

## The problem with big files

Downloading a file of several gigabytes means risking that a network cut, a sleep or a server restart forces you to start all over again. On a fragile connection, a 110 GB download might never finish.

Scribe 1.1.0 changes how downloads work, so a cut is nothing more than a pause.

## 4 MB chunks

Instead of loading the whole file into memory, Scribe downloads it **in 4 MB chunks**, written straight to disk as they arrive. The memory used stays limited to a single chunk, whatever the file size.

Every downloaded chunk is recorded: if the download is interrupted, it resumes **at the same spot**, without re-downloading what already arrived.

## A light ping during the cut

When the server stops answering, Scribe does not give up. It sends a light ping, once a minute, and resumes at the first successful ping. The screen stays stable while waiting: no interface teardown in the middle of your work, no double start of the same download.

## A check at the end

Once the last chunk arrives, Scribe checks the **final size** of the file. If bytes are missing, it resumes the missing chunks instead of declaring the file finished.

## The resume permission, explained

In the browser, resuming a download asks for access to the destination folder. Unless you choose **"Allow on every visit"**, the browser asks for access again at every resume. Scribe now explains this in its banner, so the resume is no surprise.

In the desktop app, imports use the classic file picker, with no permission window, and chunk resume happens server-side.
