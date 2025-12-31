---
"streamshare-example-service": major
---

# StreamShare API Major Update

This release introduces a complete overhaul of the data models and service architecture to provide greater flexibility, improved performance, and stricter TypeScript typing.

- **Package name**: Dependency updated from `streamshare-service` to `@streamshare/service`.
- **Full migration**: The example service has been fully updated to implement the new result models and the new link handling system.
- **Local Network Support**: The example application can now be exposed on the local network via the `npm run start:network` command (automatically uses the local IP).
