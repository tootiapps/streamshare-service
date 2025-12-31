---
"@streamshare/service": major
---

# StreamShare API Major Update

This release introduces a complete overhaul of the data models and service architecture to provide greater flexibility, improved performance, and stricter TypeScript typing.

**Compatibility: StreamShare App v3.14.0 and later**

## ⚠️ Breaking Changes

### @streamshare/service

- **Results model refactor**: The generic `StreamShareResultItem` class has been removed in favor of specialized classes: `StreamShareResultMovie`, `StreamShareResultTVShow`, `StreamShareResultUnclassified`, and `StreamShareResultFolder`.
- **Simplified link handling**: The `url: string` property on results has been replaced by a `links: PlayLink[]` array. Each `PlayLink` can now include rich metadata (codec, quality, languages, subtitles, expiration, etc.).
- **TMDB identification**: The `tmdbID: number` property has been replaced with a structured object `tmdb: { id: number, type: "movie" | "tvShow" }`.
- **Type discrimination**: The `model` property has been removed in favor of the `type` property. This property is now a literal type discriminator (`"movie"`, `"tvShow"`, `"unclassified"`, `"folder"`), ensuring better compile-time safety.
- **Endpoint structure**: `APIEndpoint` now requires a unique `id`.
- **Modularization**: The package has been reorganized into separate modules, with an index file acting as a barrel file.

## New Features

- **Enhanced player metadata**: A new metadata system for playback links, allowing UI display configuration (colors, labels).
- **Advanced folder navigation**: Introduction of `BrowseEndpoint`, enabling structured and parameterized folder navigation.
- **Hidden endpoints**: Ability to declare endpoints as `hidden` for internal API needs without exposing them in the UI.
