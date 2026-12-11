# CyberCityHelp.in — Updated Independent Review Package (v2)

This review-only branch (`independent-review-package-v2`) contains the complete updated source archive, unified patches, correction-pass diff, portable verification scripts, raw test outputs, desktop/mobile QA screenshots, and official regulatory source evidence incorporating **all 9 approved surgical corrections** plus the earlier Phase 0–3 remediation work.

> **STRICT SAFEGUARDS:**
> - **Do NOT merge this branch into `main`.**
> - **Previous review branch preserved untouched:** `independent-review-package` (`907d4dfb68ebfa122f61c7878665fa042f515382`).
> - **`main` remains unchanged at baseline:** `e84e61ed61d7dda1c8d97b4b4e023269efaaf383`.
> - **8 `INVESTIGATE` URLs remain excluded from `410`** (`PENDING_GSC_REVIEW_PATHS`) and explicitly documented as returning **HTTP `404 Not Found`** post-cutover unless migrated or otherwise dispositioned after GSC review.
> - **No deployment, DNS, Cloudflare production, WordPress, or AdSense changes have occurred.**

## Baseline & History
- **Parent / Baseline Commit (`main`):** `e84e61ed61d7dda1c8d97b4b4e023269efaaf383`
- **Previous Review Branch (Preserved):** `independent-review-package` @ `907d4dfb68ebfa122f61c7878665fa042f515382`

## Complete Artifact Inventory & SHA-256 Checksums

| File | Size | SHA-256 |
|---|---:|---|
| `correction_pass_diff.patch` | 46,984 B | `c9fb9024ab46f5cee4a1f95ad187f0a937215defec83b610d5b3311ed7f0cc8f` |
| `correction_pass_report.md` | 61,446 B | `86cfe12afebf1239cc8429d5b770c1ecbaf5b5786f671b4d76c08cb5c20cbdcf` |
| `cybercityhelp-in_source_v2.zip` | 217,656 B | `bfdd97ae89e0e6389239c7104f1a393c7027f001757b5325ba9c0b81076d4f7d` |
| `cybercityhelp_remediation_v2.patch` | 557,590 B | `adc3246c571e8441e92bd32bca5b53a088013adead3e1641d7ee407c8826dc4f` |
| `cybercityhelp_remediation_v2_text.patch` | 450,799 B | `ffe52bf78086799650cd75dddc65fcf4ca7ef3622421bedf41cf40fca6b705d3` |
| `git_metadata_v2.txt` | 2,451 B | `ce763f8044a960a761ecefb3a67fcec9dce2570b00f1fc921710de07aa5fbe60` |
| `official_source_evidence.md` | 7,698 B | `40c6819fc8dd0ec063854138bc2a876204fd1f5f8a78088e0a7fde480969fb15` |
| `raw_test_outputs_v2.txt` | 5,447 B | `6a7ab318ae2e48a789e29eb58f237af3f930251bf08ebc9b1c48cce0c0a11484` |
| `screenshots/evidence_adsense_policy_center_dec2.png` | 106,011 B | `a6335e056c5a7bd2ca8f33288041315dbc980d3de7c3fbfb84098168c3bb6b44` |
| `screenshots/qa_desktop_1280x800_migrated_find_my_device.png` | 149,364 B | `dc1bb96bcbe20ba98b7cd1ff3109fde65e817928026a900e26be9b9243036532` |
| `screenshots/qa_desktop_1280x800_wizard_jio_offset.png` | 156,730 B | `5c320afaad37a525fb0880719d2d0ccdf10f629e2da144be732b0420d6a605f3` |
| `screenshots/qa_desktop_404_post_remediation.png` | 99,027 B | `248bf86a2e15df9ed742080a714dc00c990a740e1ffc23614aa82f225676c1a3` |
| `screenshots/qa_desktop_homepage_hero.png` | 186,072 B | `87c9fe75fd05497640a7da6608bb0cafe0a6e10e38285c33c493bfd38b709ac1` |
| `screenshots/qa_mobile_375x812_link_checker_paytm.png` | 69,572 B | `84f423f54a62ad4d0e4283628ebb4c9639bb306c2893475a65c291cacedbc10e` |
| `scripts/test_middleware.mjs` | 2,637 B | `aa2dfb4066d13620c321f2af3cd062561620a6dc55b2ad4d6864778c44b497d3` |
| `scripts/verify_remediation.py` | 4,250 B | `dce2d423708a569b179877000e6d8e7168012a3443ad3f2cff35b1cff2b70f04` |

## How to Independently Reproduce All Tests
```bash
# 1. Verify patch cleanly applies to baseline e84e61ed61d7dda1c8d97b4b4e023269efaaf383
git checkout e84e61ed61d7dda1c8d97b4b4e023269efaaf383
git apply --stat independent-review-package-v2/cybercityhelp_remediation_v2.patch
git apply --check independent-review-package-v2/cybercityhelp_remediation_v2.patch

# 2. Extract updated source ZIP and run portable verification scripts independently
unzip independent-review-package-v2/cybercityhelp-in_source_v2.zip -d /tmp/cybercityhelp-v2
python3 independent-review-package-v2/scripts/verify_remediation.py /tmp/cybercityhelp-v2
node --check /tmp/cybercityhelp-v2/assets/js/main.js
node --check /tmp/cybercityhelp-v2/assets/js/tools.js
node --check /tmp/cybercityhelp-v2/functions/_middleware.js
node independent-review-package-v2/scripts/test_middleware.mjs /tmp/cybercityhelp-v2
```

## Security & Privacy Scan Summary
Every staged file and every entry inside `cybercityhelp-in_source_v2.zip` was scanned prior to upload:
- **Zero credentials, API keys, passwords, tokens, private keys, or personal Gmail addresses found.**
- **Excluded for privacy (not uploaded):** `evidence_drivesalerts_ga4_home.jpg` (full desktop capture exposing private GA4 account/property IDs & browser session details) and redundant wrapper bundle ZIPs.
