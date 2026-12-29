# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Added

- Hostnames can be used as the address.

### Changed

- Moved to the current Companion module API.
- The password is kept with the other secrets in Companion.
- New actions start with number 1 filled in.

### Fixed

- The switcher is no longer sent the password again and again when it is wrong. The connection status shows the problem.
- The connection status shows when the switcher stops answering.

## [1.0.2]

- Last release for Companion 2.
