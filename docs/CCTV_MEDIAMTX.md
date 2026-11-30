# Stall CCTV with zero GPUs: MediaMTX relay, hub isolation, 15-minute tokens

Source: the founder's Master Engineering Directive (30 Nov 2026), Part 04.

**Goal.** A parent or cadet watches **only their own assigned stallion's stall**: never another horse, another hub or another school.
This runs without GPU servers.

Status: the website side is built and tested, but nothing is live yet:
- `app/api/stream-token`, `app/api/stream-jwks` and `lib/stream/token.ts`;
- the database tables and policies, in `supabase/live/migrations/20261130002000_passport_tokens.sql`.

The cameras, the relay and the keys are owner tasks (checklist below). The /fleet stall-cam copy stays "planned" until real streams
exist.

## The four layers

| Layer | What runs | Notes |
| --- | --- | --- |
| 1 · Cameras | Commercial PoE IP cameras at each stall and arena, on the stable's NVR/router | The camera chip encodes **H.264**. Use the sub-stream (720p, 15 fps, about 1 Mbps). Set H.264, not H.265: browsers' WebRTC plays H.264. Cameras stay on the stable LAN; they are never exposed to the internet. |
| 2 · Relay | **MediaMTX** on a small CPU VPS (2 vCPU / 2 GB is plenty for dozens of stalls) | MediaMTX pulls each camera's RTSP feed and **remuxes** it (copies the H.264 packets, no transcoding) to WebRTC (WHEP) and low-latency HLS. CPU stays low because nothing is re-encoded. Reach the stable LAN over a site-to-site WireGuard tunnel from the VPS, not by port-forwarding cameras. |
| 3 · Access | Supabase: `school_hubs → equine_fleet → stall_cameras`, with Row Level Security | A parent's session resolves only the `stall_cameras` row whose `horse_id` is their cadet's `assigned_horse_id` **and** whose `hub_id` is that cadet's hub. Staff of a hub see their hub's cameras. There is no anonymous read. |
| 4 · Tokens | `GET /api/stream-token`: a signed-in session gets a **15-minute RS256 JWT** for that one path | The claim is `mediamtx_permissions: [{action: "read", path}]`. MediaMTX checks it against `GET /api/stream-jwks`. A shared link dies within 15 minutes and opens nothing else. |

## MediaMTX configuration (`mediamtx.yml`)

Path names are the `stall_cameras.stream_path` values, in the form `<hub>/<stall>` (e.g. `hub-01a/stall-03`). Use hub codenames,
never school names.

```yaml
# Only JWT-holders may read; publishing comes only from the LAN pull below.
authMethod: jwt
authJWTJWKS: https://blackstallion.academy/api/stream-jwks
authJWTClaimKey: mediamtx_permissions

rtsp: no          # nothing is served as RTSP to the internet
rtmp: no
srt: no
webrtc: yes       # WHEP: https://cctv.example/<path>/whep
hls: yes          # https://cctv.example/<path>/index.m3u8?jwt=<token>
hlsVariant: lowLatency

pathDefaults:
  sourceOnDemand: yes          # pull a camera only while someone watches
  sourceOnDemandCloseAfter: 30s
  rtspTransport: tcp

paths:
  hub-01a/stall-03:
    source: rtsp://viewer:<camera-password>@10.20.1.33:554/Streaming/Channels/102
  hub-01a/arena-1:
    source: rtsp://viewer:<camera-password>@10.20.1.40:554/Streaming/Channels/102
```

- Put the relay behind HTTPS (Caddy or nginx) at `STREAM_BASE_URL`, e.g. `https://cctv.blackstallion.academy`.
- Give each camera a read-only `viewer` user. Camera passwords live only in `mediamtx.yml` on the VPS, never in the website or
  the database.
- **Do not** store RTSP URLs with passwords in the database. `equine_fleet.stall_cctv_rtsp_url` is readable by every signed-in user
  until hardening migration `20261117001800_authenticated_read_hardening` (finding S7) is applied. Apply that first, and keep camera
  URLs in the relay's config.

## The website side

- **`GET /api/stream-token[?cadet=<uuid>]`**:
  - signed-in only; 401 when signed out, 404 when there is no camera for this viewer;
  - otherwise it answers `{ token, expiresAt, path, hls, whep }`.
- **`GET /api/stream-jwks`**: the public key set, with `kid` as the RFC 7638 thumbprint.
- **Environment:**
  - `STREAM_JWT_PRIVATE_KEY`: RSA 2048 or larger, PKCS#8 PEM. Generate it with
    `openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048`. In Vercel, paste it with `\n` for newlines.
  - `STREAM_BASE_URL`: the relay's HTTPS origin.
  - Without the key, both routes answer 503 "not configured".
- **Flutter app:** it calls the same endpoint with the user's Supabase access token as a cookie-less bearer (see
  `docs/MOBILE_BACKEND_CONTRACTS.md`). It plays `whep` (WebRTC) or falls back to `hls`, and refreshes the token before
  `expiresAt`.

## Owner checklist
1. Apply `supabase/live/migrations/20261117001800_authenticated_read_hardening.sql`, then `20261130002000_passport_tokens.sql`.
2. Generate the signing key; set `STREAM_JWT_PRIVATE_KEY` and `STREAM_BASE_URL` in Vercel.
3. Rent the VPS, install MediaMTX (a single binary), set up the WireGuard tunnel to each stable, and write `mediamtx.yml` as above.
4. For each stall: insert a `stall_cameras` row (`horse_id`, `hub_id`, `stream_path`) and set the cadet's `assigned_horse_id`.
5. Test with two parent accounts in two hubs: each sees only their own stall, and a copied link stops after 15 minutes.
