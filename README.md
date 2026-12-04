<p align="center">
  <img src="assets/banner.svg" alt="Sentinel: lightweight security toolkit for Linux" width="100%">
</p>

<p align="center">
  <a href="https://aizen-hado.github.io/sentinel-site/"><b>Website</b></a> ·
  <a href="https://aizen-hado.github.io/sentinel-site/docs.html"><b>Docs</b></a> ·
  <a href="#install"><b>Install</b></a> ·
  <a href="#commands"><b>Commands</b></a>
</p>

<p align="center">
  <img alt="version" src="https://img.shields.io/badge/version-0.3.0-15803d">
  <img alt="platform" src="https://img.shields.io/badge/platform-Linux%20x86--64-1f2937">
  <img alt="dependencies" src="https://img.shields.io/badge/dependencies-none-1f2937">
  <img alt="language" src="https://img.shields.io/badge/built%20with-Rust-b7410e">
</p>

# Sentinel

**A small, fast security guard for Linux. One file, nothing to install, nothing sent anywhere.**

Sentinel watches your machine for the things that actually hurt: unknown programs starting, programs quietly phoning home, ransomware encrypting your files, and secrets or tricks hiding in text you are about to give to an AI. It explains every alert in plain language and shows it all on a simple dashboard in your browser.

> Antivirus suites are heavy, slow and opaque. Sentinel is a single ~3 MB program that does a few things well and tells you exactly why it raised an alert.

## What it does

| | |
|---|---|
| **Watches programs** | Sees every new program the instant it starts, even ones that live for a few milliseconds, and flags the suspicious ones: running from `/tmp`, deleted after launch, miner and backdoor names, reverse-shell command lines. |
| **Watches the network** | Reports every new outgoing connection together with the exact program that made it. Flags backdoor and mining-pool ports. Optional strict mode flags anything not on your allowlist. |
| **Stops ransomware early** | Hides decoy files in a folder and watches them. Alerts when a decoy is touched, when many files change at once, or when files suddenly look encrypted. Can pause the offending program for you. |
| **Spots cache spying** | Counts the CPU's hardware cache misses for the busiest programs and alerts when one hammers the cache the way Flush+Reload and Prime+Probe attacks do. Needs real hardware counters (most virtual machines have none). Includes a `--selftest`. |
| **Guards AI use** | Scans text for passwords and API keys, prompt-injection tricks and dangerous commands before you paste it into an AI tool or run it. Never prints a secret in full. |
| **Dashboard** | A local web page with an all-clear or needs-attention banner, live activity, who is talking to the internet, and a text checker. |

## Install

Linux on 64-bit Intel or AMD. Copy these four lines into a terminal:

```bash
curl -fsSLO https://aizen-hado.github.io/sentinel-site/downloads/sentinel-linux-x86_64
curl -fsSL https://aizen-hado.github.io/sentinel-site/downloads/sentinel-linux-x86_64.sha256 | sha256sum -c
sudo install -m 755 sentinel-linux-x86_64 /usr/local/bin/sentinel
sentinel --version
```

The checksum line must print `OK`, and the last line should print `sentinel 0.3.0`.

## Quick start

Start the dashboard and protect a folder in one go:

```bash
sentinel canary init ~/Documents                 # once, as your normal user
sudo sentinel dashboard --canary ~/Documents     # then open http://127.0.0.1:7777
```

Leave the terminal open. Press `Ctrl-C` to stop. The dashboard starts every monitor for you.

## Commands

| Command | What it does |
|---|---|
| `sentinel dashboard` | Local web dashboard with live status. Options: `--port N`, `--canary DIR`, `--strict`. |
| `sentinel watch` | Reports new programs and connections, alerts on suspicious ones. Options: `--quiet`, `--strict`, `--interval MS`. |
| `sentinel fw report` | Lists open connections by program. |
| `sentinel fw allow APP...` | Adds programs to your allowlist (used by `--strict`). |
| `sentinel fw nft IP...` | Prints firewall rules that block those addresses. It never applies them. |
| `sentinel canary init DIR` | Creates decoy files and fingerprints the folder. |
| `sentinel canary watch DIR` | Watches the folder for ransomware behaviour. Options: `--freeze`, `--mass N`. |
| `sentinel canary check DIR` | Lists changed, new and missing files since the fingerprint. |
| `sentinel sidechannel` | Detects cache side-channel attacks. Options: `--selftest`, `--verbose`, `--mpki N`, `--ratio F`, `--windows N`. The dashboard runs it automatically. |
| `sentinel guard FILE` | Checks text for secrets, injection tricks and dangerous commands. Use `-` for stdin, `--redact` to mask secrets. |

Full details, options and examples are in the **[documentation](https://aizen-hado.github.io/sentinel-site/docs.html)**.

## How it works

- **New programs:** the kernel's process-events interface tells Sentinel the moment any program starts, so nothing short-lived slips past a polling loop.
- **New connections:** a tiny eBPF program inside the kernel reports each connection with the exact program behind it, even if it is dropped within a millisecond.
- **File changes:** inotify reports writes as they happen. Encryption is spotted because encrypted data looks statistically random; zips, images, videos and PDFs are recognised so they do not cause false alarms.
- **Cache spying:** `perf_event_open` hardware counters (instructions, cache lookups, cache misses) for the busiest threads. A thread that stays far above normal for several seconds in a row is reported.
- **Without root:** Sentinel says so and falls back to checking twice a second.

## Safe by design

- The dashboard listens on `127.0.0.1` only and requires a random per-run token, so other computers and other websites cannot use it.
- Nothing leaves your machine: no accounts, no telemetry, no cloud.
- Firewall rules are printed for you to read, never applied automatically.
- Secrets found by `guard` are always masked in output.
- Releases come with a SHA-256 checksum so you can verify the download.

## Requirements

- Linux, 64-bit Intel or AMD (x86-64).
- `sudo` for instant detection. Without it Sentinel still works but cannot see other users' programs.
- Linux 5.8 or newer with tracefs mounted for instant connection detection (most distributions do this already).

## Honest limits

Sentinel uses simple, explainable rules, so a determined attacker can get around it, and very short-lived activity can be missed without root. Only TCP connections are traced. Cache side-channel detection is a heuristic that needs real hardware performance counters, so it is off inside most virtual machines, and heavy memory benchmarks can resemble an attack. It is a sharp extra layer, **not a replacement for an antivirus** or for keeping your system updated.

## Uninstall

```bash
sudo rm /usr/local/bin/sentinel
rm -rf ~/.sentinel
```

If you used `canary init`, also delete the decoy files it left in each folder: `_IMPORTANT_passwords.txt`, `_tax_records_backup.txt` and `_do_not_delete.txt`.

## About this repository

This repository hosts the Sentinel website, documentation and release downloads. The source code is private.

| Path | Contents |
|---|---|
| `index.html`, `docs.html` | The website, served with GitHub Pages |
| `downloads/` | The latest release binary and its checksum |
| `assets/` | Images used by this README |

## License

The Sentinel program is © 2026 Yashsingh Chauhan, released under the MIT License.
