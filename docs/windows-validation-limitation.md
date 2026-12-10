# Windows validation limitation

Local Astro-based checks are blocked on this Windows ARM64 environment because Windows Application Control prevents Node from loading the native `@bruits/satteri-win32-arm64-msvc` binding (`ERR_DLOPEN_FAILED`). This also prevents Astro from generating its content collection types, so `tsc --noEmit` reports the resulting collection types as `never`.

Do not disable or bypass Application Control to run these checks. Run the repository's full CI workflow on Ubuntu, where the platform-specific native dependency can load, and use its result as the authoritative build, static-check, unit-test, browser-test, accessibility, and visual-baseline validation.
