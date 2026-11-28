# Stage 5 · Mirror drift audit (C26 premise)

**Date.** 2026-11-28 · read-only pass on `film/`, `probes/`, `reconcile/`. No probe, device or system source was edited; no render lane touched; no git run; no staging/restore directory created. The only file written by this pass is this one.

**Premise under test (C26).** Each probe's copy of a film-owned device is supposed to be byte-identical to the committed `film/` original. This pass pairs every film-owned copy under `stages/stage5/probes/<slot>/` with its root original, hashes both sides, and reduces every mismatch to its semantic diff.

**Mirror identification.** A probe file counts as a mirror when (i) it sits under the probe's `film/` tree (same relative path as a root `film/...` file), or (ii) `modules/island.js`, which the probe `index.html` and `_device-contract/device-contract.mjs` map to `film/devices/voxel-world.js` (`buildIsland`). Other `modules/*.js` (`pose.js`, `streaks.js`, `terrain-seat.js`) declare themselves probe stand-ins in their own headers and have no root counterpart; they are listed as **LOCAL**, not mirrors. Excluded from pairing: `index.html`, `path.js`, `sweep-path.js`, `stills/*.mjs` (eval scripts), `assets/lib/` (third-party), `.hyperframes/` artifacts, `measure-manifest.json`.

**Method.** SHA-256 (`Get-FileHash`, lowercased) and byte length per pair; line-level `Compare-Object` for every drift pair; old = committed root, new = probe copy.

## Headline counts

| Metric | Count |
|---|---:|
| Mirrors paired (film-owned copies) | 66 |
| Byte-identical (`MATCH`) | 26 |
| Drift (`DRIFT`) | 40 |
| Distinct drifted files | 12 |
| — device mirrors drifted | 8 copies / 5 distinct devices |
| — system / layer / notes mirrors drifted | 32 copies / 7 distinct files |

Drift by file (slots):

| Probe file | Drift slots |
|---|---|
| `film/devices/paper-figure.js` | s12 |
| `film/devices/groot-body.js` | s13 |
| `film/devices/site-dust.js` | s14 |
| `film/devices/equation-flow.js` | s18 |
| `modules/island.js` → `film/devices/voxel-world.js` | head, s15, s16, s17 |
| `film/systems/camera.js` | head, s13, s15, s16 |
| `film/systems/curve.js` | head, s11, s12, s13, s15, s16, s17, s18 |
| `film/systems/post.js` | head, s11, s12, s13, s15, s17, s18 |
| `film/systems/hud.js` | s15 |
| `film/layers/hud.html` | s15 |
| `film/notes.js` | s15 |
| `film/timing.js` | cloud, head, s11, s12, s13, s14, s15, s16, s17, s18 |

## 1. Mirror inventory and hash/byte pairing

Status: `MATCH` = SHA-256 equal; `DRIFT` = hash differs. Hashes are SHA-256 (full), bytes in decimal.

| Slot | Probe file | Root original | Probe B | Root B | Probe SHA-256 | Root SHA-256 | Status |
|---|---|---|---:|---:|---|---|---|
| cloud | `film/devices/finale-cloud.js` | `film/devices/finale-cloud.js` | 8064 | 8064 | a80d912e34de2bc74b7ac2e2a3d7a7eb16d24ac5fdc6a24e160f69674bb18ea2 | a80d912e34de2bc74b7ac2e2a3d7a7eb16d24ac5fdc6a24e160f69674bb18ea2 | MATCH |
| cloud | `film/systems/tokens.js` | `film/systems/tokens.js` | 1331 | 1331 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | MATCH |
| cloud | `film/timing.js` | `film/timing.js` | 10097 | 11594 | 89c829af75563e3afc42f4370390910b8f729ecfb85dfe6c33ef14bf7aaa3992 | d492ece7ea01fe03512735c32c8f2e19e5627f662efca94cfc8c4e8cd538c30a | DRIFT |
| head | `film/systems/camera.js` | `film/systems/camera.js` | 21077 | 28958 | a7afcfac7ab5448524568dafd452367bf6d439e9ec0d942854e87d61188dca23 | 6ac3a13aa7c007c4507a8d097eb81c437956e5e62a7632fd2502d3ad728893e2 | DRIFT |
| head | `film/systems/change.js` | `film/systems/change.js` | 2641 | 2641 | baa089a3c4d431a46f5ac358608a0589627a54ab833492712ed34bac7181db1a | baa089a3c4d431a46f5ac358608a0589627a54ab833492712ed34bac7181db1a | MATCH |
| head | `film/systems/curve.js` | `film/systems/curve.js` | 6720 | 7141 | 31ee787789eae8016ad0b75592452447cdf7258426351600dc99242a26dbb884 | d733c8038568de072fa4df63a3db0f16af7ef1a164d3d29dc725b47c0b98ef4b | DRIFT |
| head | `film/systems/depth.js` | `film/systems/depth.js` | 14220 | 14220 | a0253d4ee909c311b1544ad9430f1123c9d3db47168c6adad60c5138361f849a | a0253d4ee909c311b1544ad9430f1123c9d3db47168c6adad60c5138361f849a | MATCH |
| head | `film/systems/journey.js` | `film/systems/journey.js` | 1420 | 1420 | aecc7988a6f28edf56025923e6813c98acc954fc3aef8d1f7eaf0ea5ac0c607f | aecc7988a6f28edf56025923e6813c98acc954fc3aef8d1f7eaf0ea5ac0c607f | MATCH |
| head | `film/systems/post.js` | `film/systems/post.js` | 5092 | 5164 | e8619b2b66ddaede73d2492474d98c11e8b71771f26ebea721b5d8620d8c0f4e | ab376c86afadc28eb10051634d3646318279e5f555e6d00289931cdfdd359a75 | DRIFT |
| head | `film/systems/tokens.js` | `film/systems/tokens.js` | 1331 | 1331 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | MATCH |
| head | `film/timing.js` | `film/timing.js` | 10182 | 11594 | 447bb33e86bbd115d93724513229caf2561a033599421d440d70a5b17e403a07 | d492ece7ea01fe03512735c32c8f2e19e5627f662efca94cfc8c4e8cd538c30a | DRIFT |
| head | `modules/island.js` | `film/devices/voxel-world.js` | 13992 | 15479 | 0d31a65d0c3f101ead0bb231e73db55b1977f5f4ad292089909112824c99bcb2 | 003d0722d736013355f8d7cb1203d74fa20d2536e5c43241305bad33591c0602 | DRIFT |
| s11 | `film/devices/search-tree.js` | `film/devices/search-tree.js` | 12527 | 12527 | 5bf09e8ccb9f8ea5ae69c6bbcc8b3e1ab3eab6e922c7d979b0f47a781466a601 | 5bf09e8ccb9f8ea5ae69c6bbcc8b3e1ab3eab6e922c7d979b0f47a781466a601 | MATCH |
| s11 | `film/systems/curve.js` | `film/systems/curve.js` | 7136 | 7141 | c1e0dc26e98d784ccc7aa32e85fa78e553c4d20658078b6f39f43ac5877977ba | d733c8038568de072fa4df63a3db0f16af7ef1a164d3d29dc725b47c0b98ef4b | DRIFT |
| s11 | `film/systems/post.js` | `film/systems/post.js` | 5092 | 5164 | e8619b2b66ddaede73d2492474d98c11e8b71771f26ebea721b5d8620d8c0f4e | ab376c86afadc28eb10051634d3646318279e5f555e6d00289931cdfdd359a75 | DRIFT |
| s11 | `film/systems/tokens.js` | `film/systems/tokens.js` | 1331 | 1331 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | MATCH |
| s11 | `film/timing.js` | `film/timing.js` | 10494 | 11594 | a35dc0ec1825d98d8d0ea7336d016fa3480f125a7b0ba07f943c8adfb331c416 | d492ece7ea01fe03512735c32c8f2e19e5627f662efca94cfc8c4e8cd538c30a | DRIFT |
| s12 | `film/devices/paper-figure.js` | `film/devices/paper-figure.js` | 11098 | 10430 | afbe178fcd0b57c537a02d2cb13f56813b49d7006d19882b6a1bb48b7bfd589e | 9fc909687f5b41a3cc5294cb7d6649f1c13e7288fbaca1545cb74664460c9121 | DRIFT |
| s12 | `film/systems/curve.js` | `film/systems/curve.js` | 6720 | 7141 | 31ee787789eae8016ad0b75592452447cdf7258426351600dc99242a26dbb884 | d733c8038568de072fa4df63a3db0f16af7ef1a164d3d29dc725b47c0b98ef4b | DRIFT |
| s12 | `film/systems/post.js` | `film/systems/post.js` | 5092 | 5164 | e8619b2b66ddaede73d2492474d98c11e8b71771f26ebea721b5d8620d8c0f4e | ab376c86afadc28eb10051634d3646318279e5f555e6d00289931cdfdd359a75 | DRIFT |
| s12 | `film/systems/tokens.js` | `film/systems/tokens.js` | 1331 | 1331 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | MATCH |
| s12 | `film/timing.js` | `film/timing.js` | 10141 | 11594 | bf98758d6313f371ace0d3b4424adbcc1eb81d4765e559021bfaba6a57afe250 | d492ece7ea01fe03512735c32c8f2e19e5627f662efca94cfc8c4e8cd538c30a | DRIFT |
| s13 | `film/devices/groot-body.js` | `film/devices/groot-body.js` | 13506 | 13785 | 9c5f40e7b39a914057aa22c219de5406d8fedffca85120b5d67fe90123702447 | 4a0e7c4fc30607d7a2a8c39c76caa622b5a28b319d4652810dc7fc77472cae75 | DRIFT |
| s13 | `film/systems/camera.js` | `film/systems/camera.js` | 23121 | 28958 | 087fa9bf09d4c1252dc0883a8ce3f88db6d6fd37473a45c9efaedfe0b973bb02 | 6ac3a13aa7c007c4507a8d097eb81c437956e5e62a7632fd2502d3ad728893e2 | DRIFT |
| s13 | `film/systems/change.js` | `film/systems/change.js` | 2641 | 2641 | baa089a3c4d431a46f5ac358608a0589627a54ab833492712ed34bac7181db1a | baa089a3c4d431a46f5ac358608a0589627a54ab833492712ed34bac7181db1a | MATCH |
| s13 | `film/systems/curve.js` | `film/systems/curve.js` | 7136 | 7141 | c1e0dc26e98d784ccc7aa32e85fa78e553c4d20658078b6f39f43ac5877977ba | d733c8038568de072fa4df63a3db0f16af7ef1a164d3d29dc725b47c0b98ef4b | DRIFT |
| s13 | `film/systems/depth.js` | `film/systems/depth.js` | 14220 | 14220 | a0253d4ee909c311b1544ad9430f1123c9d3db47168c6adad60c5138361f849a | a0253d4ee909c311b1544ad9430f1123c9d3db47168c6adad60c5138361f849a | MATCH |
| s13 | `film/systems/journey.js` | `film/systems/journey.js` | 1420 | 1420 | aecc7988a6f28edf56025923e6813c98acc954fc3aef8d1f7eaf0ea5ac0c607f | aecc7988a6f28edf56025923e6813c98acc954fc3aef8d1f7eaf0ea5ac0c607f | MATCH |
| s13 | `film/systems/post.js` | `film/systems/post.js` | 5092 | 5164 | e8619b2b66ddaede73d2492474d98c11e8b71771f26ebea721b5d8620d8c0f4e | ab376c86afadc28eb10051634d3646318279e5f555e6d00289931cdfdd359a75 | DRIFT |
| s13 | `film/systems/tokens.js` | `film/systems/tokens.js` | 1331 | 1331 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | MATCH |
| s13 | `film/timing.js` | `film/timing.js` | 10532 | 11594 | 69290870f82d0d9671441de77243aaf83480f125a7b0ba07f943c8adfb331c416 | d492ece7ea01fe03512735c32c8f2e19e5627f662efca94cfc8c4e8cd538c30a | DRIFT |
| s14 | `film/devices/site-dust.js` | `film/devices/site-dust.js` | 15665 | 16022 | 86ac508d8ee7814427d79270aad3a098ed67ecff4e2d32a4159113759ccd2e3b | 4b7b97fcd60aa3f483e0702ceaff22f416520007fd72db245059cbf2625a607c | DRIFT |
| s14 | `film/systems/tokens.js` | `film/systems/tokens.js` | 1331 | 1331 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | MATCH |
| s14 | `film/timing.js` | `film/timing.js` | 10658 | 11594 | ccbc952fac021a75a3100e314a9a43bcbe88492e3e6f5a341f94b3b406fa0323 | d492ece7ea01fe03512735c32c8f2e19e5627f662efca94cfc8c4e8cd538c30a | DRIFT |
| s15 | `film/devices/prompt-typing.js` | `film/devices/prompt-typing.js` | 6196 | 6196 | 7a49c5fc4dcee3fce91638fd6f7e61d7a0a7fa9b199db2a8b476d9144cbe3960 | 7a49c5fc4dcee3fce91638fd6f7e61d7a0a7fa9b199db2a8b476d9144cbe3960 | MATCH |
| s15 | `film/layers/hud.html` | `film/layers/hud.html` | 5883 | 5644 | 170c0d02edcb18f3142e03122d397dd13c1b5101707a8c8b504ed43a4cf59146 | dbfe2cee92c1d93c7702c9c9496404d68612bc136f05a68a96a4b74f89732ba9 | DRIFT |
| s15 | `film/notes.js` | `film/notes.js` | 1095 | 1555 | 04a6d766f836ddbb942b4fbb25c01cfeb589c925ebdee2ba0bba1d0fbc528720 | f19caf2850b66ddd89fa98123488cdfcfa772999f0c5b436f88038c12844 | DRIFT |
| s15 | `film/systems/camera.js` | `film/systems/camera.js` | 23121 | 28958 | 087fa9bf09d4c1252dc0883a8ce3f88db6d6fd37473a45c9efaedfe0b973bb02 | 6ac3a13aa7c007c4507a8d097eb81c437956e5e62a7632fd2502d3ad728893e2 | DRIFT |
| s15 | `film/systems/change.js` | `film/systems/change.js` | 2641 | 2641 | baa089a3c4d431a46f5ac358608a0589627a54ab833492712ed34bac7181db1a | baa089a3c4d431a46f5ac358608a0589627a54ab833492712ed34bac7181db1a | MATCH |
| s15 | `film/systems/curve.js` | `film/systems/curve.js` | 7136 | 7141 | c1e0dc26e98d784ccc7aa32e85fa78e553c4d20658078b6f39f43ac5877977ba | d733c8038568de072fa4df63a3db0f16af7ef1a164d3d29dc725b47c0b98ef4b | DRIFT |
| s15 | `film/systems/depth.js` | `film/systems/depth.js` | 14220 | 14220 | a0253d4ee909c311b1544ad9430f1123c9d3db47168c6adad60c5138361f849a | a0253d4ee909c311b1544ad9430f1123c9d3db47168c6adad60c5138361f849a | MATCH |
| s15 | `film/systems/hud.js` | `film/systems/hud.js` | 10102 | 9772 | 6cadf738eb5c75840451a467c4ffda427679e4c4171b3f0115cb883ae83e1607 | 94a93e6160196c8c70096dc17d7a9a7087f7f4da42a3bf1227127ae21767d4a3 | DRIFT |
| s15 | `film/systems/journey.js` | `film/systems/journey.js` | 1420 | 1420 | aecc7988a6f28edf56025923e6813c98acc954fc3aef8d1f7eaf0ea5ac0c607f | aecc7988a6f28edf56025923e6813c98acc954fc3aef8d1f7eaf0ea5ac0c607f | MATCH |
| s15 | `film/systems/layer.js` | `film/systems/layer.js` | 488 | 488 | a85da73300b36ac4beecba2b6ae11c10d2c8c4ee898141dd087980c77079e684 | a85da73300b36ac4beecba2b6ae11c10d2c8c4ee898141dd087980c77079e684 | MATCH |
| s15 | `film/systems/post.js` | `film/systems/post.js` | 5092 | 5164 | e8619b2b66ddaede73d2492474d98c11e8b71771f26ebea721b5d8620d8c0f4e | ab376c86afadc28eb10051634d3646318279e5f555e6d00289931cdfdd359a75 | DRIFT |
| s15 | `film/systems/tokens.js` | `film/systems/tokens.js` | 1331 | 1331 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | MATCH |
| s15 | `film/timing.js` | `film/timing.js` | 10510 | 11594 | 42667c97d4678caf1d468d832616600a15d02e880c9b93de26d14f9f4aa0af9f | d492ece7ea01fe03512735c32c8f2e19e5627f662efca94cfc8c4e8cd538c30a | DRIFT |
| s15 | `modules/island.js` | `film/devices/voxel-world.js` | 14705 | 15479 | c834c73f0f7a79cd518215c4688a5e0bf711f73a8a3485d9e61b4e1f7fb643af | 003d0722d736013355f8d7cb1203d74fa20d2536e5c43241305bad33591c0602 | DRIFT |
| s16 | `film/systems/camera.js` | `film/systems/camera.js` | 23537 | 28958 | 18285ad5830238671dd6ed6402e4f4787b164ee320fca124e2ec374bf85e25c1 | 6ac3a13aa7c007c4507a8d097eb81c437956e5e62a7632fd2502d3ad728893e2 | DRIFT |
| s16 | `film/systems/change.js` | `film/systems/change.js` | 2641 | 2641 | baa089a3c4d431a46f5ac358608a0589627a54ab833492712ed34bac7181db1a | baa089a3c4d431a46f5ac358608a0589627a54ab833492712ed34bac7181db1a | MATCH |
| s16 | `film/systems/curve.js` | `film/systems/curve.js` | 7136 | 7141 | c1e0dc26e98d784ccc7aa32e85fa78e553c4d20658078b6f39f43ac5877977ba | d733c8038568de072fa4df63a3db0f16af7ef1a164d3d29dc725b47c0b98ef4b | DRIFT |
| s16 | `film/systems/journey.js` | `film/systems/journey.js` | 1420 | 1420 | aecc7988a6f28edf56025923e6813c98acc954fc3aef8d1f7eaf0ea5ac0c607f | aecc7988a6f28edf56025923e6813c98acc954fc3aef8d1f7eaf0ea5ac0c607f | MATCH |
| s16 | `film/systems/tokens.js` | `film/systems/tokens.js` | 1331 | 1331 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | MATCH |
| s16 | `film/timing.js` | `film/timing.js` | 10658 | 11594 | ccbc952fac021a75a3100e314a9a43bcbe88492e3e6f5a341f94b3b406fa0323 | d492ece7ea01fe03512735c32c8f2e19e5627f662efca94cfc8c4e8cd538c30a | DRIFT |
| s16 | `modules/island.js` | `film/devices/voxel-world.js` | 13992 | 15479 | 0d31a65d0c3f101ead0bb231e73db55b1977f5f4ad292089909112824c99bcb2 | 003d0722d736013355f8d7cb1203d74fa20d2536e5c43241305bad33591c0602 | DRIFT |
| s17 | `film/systems/curve.js` | `film/systems/curve.js` | 7136 | 7141 | c1e0dc26e98d784ccc7aa32e85fa78e553c4d20658078b6f39f43ac5877977ba | d733c8038568de072fa4df63a3db0f16af7ef1a164d3d29dc725b47c0b98ef4b | DRIFT |
| s17 | `film/systems/post.js` | `film/systems/post.js` | 5092 | 5164 | e8619b2b66ddaede73d2492474d98c11e8b71771f26ebea721b5d8620d8c0f4e | ab376c86afadc28eb10051634d3646318279e5f555e6d00289931cdfdd359a75 | DRIFT |
| s17 | `film/systems/tokens.js` | `film/systems/tokens.js` | 1331 | 1331 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | MATCH |
| s17 | `film/timing.js` | `film/timing.js` | 10570 | 11594 | cda65a92b2c0fa92e4e251e9cf2154ad95428045f27b64f6c1b0c63466d59169 | d492ece7ea01fe03512735c32c8f2e19e5627f662efca94cfc8c4e8cd538c30a | DRIFT |
| s17 | `modules/island.js` | `film/devices/voxel-world.js` | 13992 | 15479 | 0d31a65d0c3f101ead0bb231e73db55b1977f5f4ad292089909112824c99bcb2 | 003d0722d736013355f8d7cb1203d74fa20d2536e5c43241305bad33591c0602 | DRIFT |
| s18 | `film/devices/equation-flow.js` | `film/devices/equation-flow.js` | 20844 | 21165 | 71a0ebd2e88b7e30485bbeafd445008c7e7232414a223022984401625c7a9466 | c0fb145ff78ef144a792ee25d8bb1c293ecb6c10a0cb0f18b3cb0acb338cd044 | DRIFT |
| s18 | `film/devices/finale-cloud.js` | `film/devices/finale-cloud.js` | 8064 | 8064 | a80d912e34de2bc74b7ac2e2a3d7a7eb16d24ac5fdc6a24e160f69674bb18ea2 | a80d912e34de2bc74b7ac2e2a3d7a7eb16d24ac5fdc6a24e160f69674bb18ea2 | MATCH |
| s18 | `film/systems/curve.js` | `film/systems/curve.js` | 7136 | 7141 | c1e0dc26e98d784ccc7aa32e85fa78e553c4d20658078b6f39f43ac5877977ba | d733c8038568de072fa4df63a3db0f16af7ef1a164d3d29dc725b47c0b98ef4b | DRIFT |
| s18 | `film/systems/post.js` | `film/systems/post.js` | 5092 | 5164 | e8619b2b66ddaede73d2492474d98c11e8b71771f26ebea721b5d8620d8c0f4e | ab376c86afadc28eb10051634d3646318279e5f555e6d00289931cdfdd359a75 | DRIFT |
| s18 | `film/systems/tokens.js` | `film/systems/tokens.js` | 1331 | 1331 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | fd59e8f4d3365acf1574c067898d042c8f9f2e4f901101bdee6909b14477e6f9 | MATCH |
| s18 | `film/timing.js` | `film/timing.js` | 10570 | 11594 | cda65a92b2c0fa92e4e251e9cf2154ad95428045f27b64f6c1b0c63466d59169 | d492ece7ea01fe03512735c32c8f2e19e5627f662efca94cfc8c4e8cd538c30a | DRIFT |

LOCAL non-mirror probe files (no root counterpart; recorded for completeness, not mirrors): shared harness `_device-contract/alias-loader.mjs`, `_device-contract/device-contract.mjs`; per-slot `index.html`, `path.js`, `sweep-path.js` (s16, head), `measure-manifest.json` (head); `head/modules/pose.js`; `s17/modules/streaks.js`; `s18/modules/terrain-seat.js`.

## 2. Drift classification

### 2.1 Class (a) — world-content changes in device mirrors

These live in film-owned device copies and change what the mounted world looks like: geometry, tokens, cohort layout, material tone, or on-device beat timing.

#### 2.1.1 s12 · `film/devices/paper-figure.js` (probe 11098 B / root 10430 B)

Contract shape kept: probe L299 still returns `{ object, figure, head, park, play, count, facts, width, height }` like root L286. All differences are content/param tuning plus a local clock re-anchor.

| Root line | Root value | Probe line | Probe value | Kind |
|---|---|---|---|---|
| L29 | `STAR_COUNT = 240` | L29 | `STAR_COUNT = 180` | constant · background star density |
| L134 | ink mat `opacity: 0.92` | L147 | `opacity: 0.85` | material opacity |
| L177 | stars mat `opacity: 0.5` | L190 | `opacity: 0.35` | material opacity |
| L186 | `CircleGeometry(0.075, 20)` | L199 | `CircleGeometry(0.06, 20)` | geometry radius |
| L202 | `label.scale.setScalar(0.55)` | L215 | `label.scale.setScalar(0.46)` | label scale |
| L220 | headGlow `opacity: 0.85` | L233 | `opacity: 0.6` | material opacity |
| L225 | `headGlow.scale.setScalar(0.85)` | L238 | `headGlow.scale.setScalar(0.7)` | glow scale |
| L264 | label opacity `= labelP` | L277 | `= 0.85 * labelP` | opacity multiplier |
| L271 | A beat `smooth(t / 0.5333)` | L284 | `smooth(t / A_END)`, `A_END = 0.7758` (L36) | timing constant · **unclear, see §4** |
| L275 | C beat `smooth((t - 2.8667) / (3.3 - 2.8667))` | L288 | `smooth((t - C_START) / (C_END - C_START))`, `C_START = 4.1697` (L37), `C_END = 4.8` (L38) | timing constants · **unclear, see §4** |
| L272 | A scale `1.05 - 0.05*q` | L285 | `REST_SCALE + 0.05*(1-q)`, `REST_SCALE = 1.05` (L80) | scale law |
| L276 | C exit scale `1 + 0.45*q` | L289 | `REST_SCALE * (1 + 0.15*q)` | exit scale law |
| L277 | C exit position `(-1.9*q, 1.8*q, 0)` | L290 | `(-0.6*q, 0, 0)` | exit offset |
| hold | hold scale `1` | L292 | hold scale `REST_SCALE` (1.05) | hold scale |

#### 2.1.2 s13 · `film/devices/groot-body.js` (probe 13506 B / root 13785 B)

Only two on-device constants differ in content; the rest is stale contract shape (§2.2).

| Root line | Root value | Probe line | Probe value | Kind |
|---|---|---|---|---|
| L20 | `T_EXIT = 4.9` | L23 | `T_EXIT = 4.7515` | timing constant · **unclear, see §4** |
| L21 | `MORPH = 0.55` | L24 | `MORPH = 0.5333` | timing constant · **unclear, see §4** |

#### 2.1.3 s14 · `film/devices/site-dust.js` (probe 15665 B / root 16022 B)

`LAYOUT` cohort geometry, split shares, settle/suspended timing and particle size were retuned for the probe's fill/glide read. Contract return is stale (§2.2).

| Root line | Root value | Probe line | Probe value | Kind |
|---|---|---|---|---|
| L39 | `groundRadius: 3.4` | L39 | `groundRadius: 3.8` | Layout · ground disc radius |
| L40 | `shell: { x: 8, y: 15, z: 8 }` | L40 | `shell: { x: 6.4, y: 13, z: 6.4 }` | Layout · cloud shell extent |
| L41 | `ringShare: 0.4` | L41 | `ringShare: 0.36` | Layout · cohort split |
| L42 | `groundShare: 0.3` | L42 | `groundShare: 0.34` | Layout · cohort split |
| L46 | `settle: { delayMax: 0.5, spanMin: 1.2, spanMax: 4.0 }` | L46 | `settle: { delayMax: 0.5, spanMin: 1.0, spanMax: 3.4 }` | Layout · settle timing |
| L47 | `suspended: { delayMin: 0.3, delayMax: 1.4, spanMin: 4.0, spanMax: 8.0, yMin: 3, yMax: 10 }` | L47 | `suspended: { delayMin: 0.5, delayMax: 1.7, spanMin: 4.6, spanMax: 8.6, yMin: 2.2, yMax: 7.5 }` | Layout · suspended band timing/height |
| L85, L87 | shell spread factor `0.7` | L85, L87 | `0.55` | Layout · x/z origin spread |
| L107 | dust radius scale `1.0` | L107 | `0.8` | particle size |

#### 2.1.4 s15 · `modules/island.js` → `film/devices/voxel-world.js` (probe 14705 B / root 15479 B)

Real probe-side daylight lift plus a repositioned pond; the shared voxel-world device. Contract return and PALETTE import are stale (§2.2).

| Root line | Root value | Probe line | Probe value | Kind |
|---|---|---|---|---|
| L69 | `POND = { center: [0, 7.0], rx: 4.5, rz: 3.6 }` | L47 | `POND = { center: [0, 6.2], rx: 3.8, rz: 3.0 }` | world geometry · pond position/size |
| L80 | `leaf: PALETTE.leaf` (`#7CBF5A`) | L67 | `leaf: "#8CCE6B"` | material token |
| L81 | `loam: PALETTE.loam` (`#B98A63`) | L68 | `loam: "#C69A76"` | material token |
| L82 | `water: PALETTE.water` (`#4E7FA8`) | L69 | `water: "#6FA5CC"` | material token |
| L109 | fogColor `PALETTE.sky` (`#B7C5D3`) | L74/L100 | `SKY_TONE = "#CBD8E4"` | token / atmosphere |
| L110 | `fogNear: 34` | L101 | `fogNear: 24` | atmosphere constant |
| L111 | `fogFar: 130` | L102 | `fogFar: 95` | atmosphere constant |
| L140 | shader `key = 0.82 + 0.18 * …` | L133 | `key = 0.85 + 0.15 * …` | lighting constant |
| L141 | shader `fill = 0.16 * …` | L134 | `fill = 0.25 * …` | lighting constant |
| L143 | `col = vColor * (key + fill)` | L135/L137 | `amb = 0.46`; `col = vColor * (amb + key*0.55 + fill)` | lighting logic · added ambient floor |
| L201, L209 | grass/leaf threshold `r <= 0.82` | L195, L203 | `r <= 0.88` | geometry/token rule (×2 sites) |

### 2.2 Contract-staleness drift (not world content; root already carries the newer contract)

These probes predate the five-key mount contract (`park`, `play`, `sharp`, `flat`). Their bodies match the root device apart from the factory signature and the returned object; mounting uses the root file, so the missing keys never ship. No world-content change sits behind them.

| Slot · file | Root contract | Probe contract | Content check |
|---|---|---|---|
| head / s16 / s17 · `modules/island.js` | root L385 `{ object: mesh, park, play, sharp: null, flat: true, count, byToken, facts }`; root L382–383 build `park`/`play` | probe L363 (head/s16/s17) `{ object: mesh, count, byToken, facts }`; no `park`/`play`/`sharp`/`flat` | Body constants verified equal to root: pond `[0,7.0]`/4.5/3.6, PALETTE tokens, fog 34/130, key 0.82+0.18, threshold 0.82. No content drift. |
| s13 · `film/devices/groot-body.js` | root L244 `makeGrootBody(THREE, options = {}, seed)`, L245 legacy-number `bodySeed`; root L371 `{ object: group, park, play, sharp: null, flat: false, facts }` | probe L242 `makeGrootBody(THREE, seed = 13013)`, L243 `planBody(seed)`; probe L368 `{ object: group, facts, play }` (`park` built at L294 but not returned) | Only the two timing constants in §2.1.2 differ in content. |
| s14 · `film/devices/site-dust.js` | root L397–407 `{ object, points, glow, park, play, render, count, facts, sharp: null, flat: false }` | probe L394 `{ object, points, glow: headGroup, play, render, count, facts }` | Content differences are the §2.1.3 LAYOUT rows only. |
| s18 · `film/devices/equation-flow.js` | root L258 `const park = new THREE.Vector3(0.05, 1.5, 0.05)`; root L511–524 `{ object, overlay, cloud, orb, head, park, play, render, count, facts, sharp: null, flat: false }` | probe L508 `{ object, overlay, cloud, orb, head, play, render, count, facts }` | Facts/`reference` extents and object counts byte-identical; no content drift. |

### 2.3 Class (b) — probe-local / system-specialization drift (non-mirror framing or mount-replaced systems)

Drifting systems and layers that the mount batch replaces from the committed `film/`; their probe-side values are stand-ins, not content to port into a device.

| Slot(s) | File | Drift shape | Why (b) |
|---|---|---|---|
| all 10 probes | `film/timing.js` | Global `FILM` / `CLOCK` / `CHANGE` constants identical to root; only per-node `camera` beats differ (probe keeps its own window's push/aim/beats; one node carries probe beats where root carries a `path` of poses). | Schedule system; mount reads committed root clock. Probe beats are C23 stand-in poses. |
| head, s13, s15, s16 | `film/systems/camera.js` | Stale snapshot: root has since added the boom axis, world-axes station frame and `STATION_ELEV_DEG`; probe copies predate them. `LIFT_UP`: head probe L75 `4.6` vs root L75 `3.55`; s13/s15/s16 keep `3.55`. s16 copy matches s13/s15 line-for-line; its different hash is EOL/whitespace only (§2.4). | Camera system, replaced at mount (C23); probe rig motion lives in local `path.js`/`pose.js`. |
| s15 | `film/systems/hud.js` | Diverged note renderer: probe draws glyph-level wave/shake and per-letter append with a glow prop; root splits notes into `parts` (dim / verdict) and sets a `--glow` CSS var. | HUD system; mount uses root `hud.js`; probe strings/effects are C24 stand-ins. |
| s15 | `film/layers/hud.html` | Ink re-home: probe L25–26 `--paper: var(--void)`, `--smoke: var(--panel)`; note color reads `--paper`; script block re-homes time via `SLOT_OFFSET`; root keeps the ember-flare note styling and night ink. Probe header states the copy lives in the probe only; station-to-ink mapping is the C24 mount-batch system change. | Layer stand-in for the daylight station; root layer untouched. |
| s15 | `film/notes.js` | Root carries notes `s02`, `s03`, `s04`; probe keeps `s02`, `s03` only — the `s04` "Almost. It's Cat." note (root L17–23) is absent. | Notes ledger trimmed to the probe's own window; root notes are the committed copy. |
| s17 | `modules/streaks.js` (LOCAL, no root counterpart) | Stand-in streak field: seed 2048, count 240, lower band 80, tokens `wire #C9CDD4` / `strand #EDEAE2` / `smoke #ACB1BB`. Explicitly not promoted to a film device (L30/C26). | Probe-local stand-in; real beam/star field waits for C24. |
| s18 | `modules/terrain-seat.js` (LOCAL) | Probe stand-in seat/world-scale numbers; header states world scale and seat are re-homed by the mount. | Probe-local stand-in. |
| head | `modules/pose.js` (LOCAL) | Probe-local camera seam. | Probe-local. |
| all slots | `index.html`, `path.js`, `sweep-path.js` | Local composition: P/T/zoom/roll/scale beats, group-level transforms. E.g. s17 `index.html` L149 `island.object.scale.set(0.92, 0.8, 0.92)` (group squash only; device voxels/tokens untouched, per L146 comment) and L145 `rotation.y = Math.PI`. | Non-mirror probe files; pure framing stand-ins (C23). |

### 2.4 Class (c) — irrelevant / equivalent-wiring drift

| Slot(s) | File | Difference | Why irrelevant |
|---|---|---|---|
| s11, s13, s15, s16, s17, s18 | `film/systems/curve.js` | Body already carries the `dim` uniform/param (`dim: { value: 1 }`, `uniform float dim`, `setWindow(cut, reveal, dim = 1)`); only the L41 header comment still says `setWindow(cut, reveal)` while root L41 says `setWindow(cut, reveal, dim)`. | Comment-only; runtime behavior equal. |
| head, s12 | `film/systems/curve.js` | Pre-`dim` snapshot: `setWindow = (cut, reveal) =>` with no dim uniform. | Stale system snapshot, already covered by §2.3 camera-style replacement; no probe content edit. |
| head, s11, s12, s13, s15, s17, s18 | `film/systems/post.js` | Probe drops `import { OPEN } from "./tokens.js"` and the `export { OPEN }` re-export, pinning `export const OPEN = 0.43` locally (probe L9); root imports/re-exports `OPEN` from tokens. Root `tokens.js` L39 `OPEN = 0.43` — values equal. | Wiring/indirection only; exposure tier unchanged. |
| s16 | `film/systems/camera.js` | Content lines identical to the s13/s15 camera copy; hash/byte difference (23537 vs 23121) is line-ending/whitespace encoding. | EOL/whitespace only. |
| head/s16/s17/s15 · `island.js`; all drifted devices | Root header/comment block | Probe copies replace the root module header block (C26 ownership note) with probe-local comments; root-only comment lines. | Comment block only; excluded from content judgment. |

## 3. Port decisions for each (a) drift

Mount uses the committed root `film/` files; a probe mirror is never shipped as-is. The question per row: must the mount batch port the probe's value into the root device? "No blind port" means the value is a probe stand-in the mount batch must re-derive or accept on design sign-off, not copy over.

| Slot | File · param | Port into root device? | Consequence if not ported |
|---|---|---|---|
| s15 | Pond `center [0,7.0]→[0,6.2]`, `rx 4.5→3.8`, `rz 3.6→3.0` | **Review, do not blind-port.** The pond is shared voxel-world geometry also mounted into s16/s17/s18's passes; shrinking/relocating it root-wide changes those slots too. The near-shore read is an s15 framing choice (probe comment L47). | Mounted s15 shows the root pond: larger ellipse, farther out at z = 7.0; the arrive/hold stills read a different water shape than the probe frames — wider water band, not the single near-shore patch the probe framed. |
| s15 | Tokens `leaf/loam/water/sky` lifted to `#8CCE6B/#C69A76/#6FA5CC/#CBD8E4`; fog 34/130→24/95; shader ambient floor `amb 0.46`, key/fill retuned; grass threshold 0.82→0.88 | **Review under C24 lighting reconcile.** The daylight lift is a booked trait (`aesthetic.md` §15, K6), but the root device still carries the dawn/frozen palette; moving these hexes into the shared device re-tints every slot's world material. | Mounted world keeps root dawn tones: darker leaf/loam/water, wider fog falloff, no ambient floor on side faces, sparser grass (0.82). s15 arrive/hold reads darker and flatter-sided than the probe stills; contrast against the bright sky drops. |
| s14 | `site-dust` LAYOUT: ground radius, shell, ring/ground shares, settle/suspended timing and band, spread 0.7→0.55, mote scale 1.0→0.8 | **Re-derive against booked design (C13/T5.2/C24); no blind copy.** These are cohort stand-ins paying the C24 station mount and camera line; the committed root layout is the design default. | Mounted s14 cloud uses root shell `{8,15,8}`, ring-heavier 0.4/0.3 split, taller suspended band (y 3–10), wider 0.7 spread and full-size motes: a taller, wider, ring-weightier cloud than the probe's tight lower column; bbox and cohort read differ from probe stills. |
| s12 | Star count 240→180; ink/stars/glow opacities; dot radius 0.075→0.06; label 0.55→0.46; glow 0.85→0.7; label opacity ×0.85; exit scale `1+0.45q`→`1.05*(1+0.15q)`; exit offset `(-1.9,1.8)`→`(-0.6,0)`; hold scale 1→1.05 | **Review at station mount (C24/T3.2).** Probe stand-in sizing/opacity paying the station-frame mount; root values are the design default. Timing subset below is unclear pending C27. | Mounted s12 figure keeps 240 stars, higher opacities (0.92/0.5/0.85), larger dot/label/glow, and the root exit: ×1.45 flying up-left `(-1.9, +1.8)`. Probe's lighter, smaller, shallower-exit figure is not reproduced. |
| s12 | Beat constants `A_END 0.7758`, `C_START 4.1697`, `C_END 4.8` (root 0.5333 / 2.8667 / 3.3) | **Unclear — hold for C27/T3.1 re-anchor** (§4). Do not port probe seconds into the shared device until the film window settles. | Until re-anchored, whichever clock the mount drives decides the beat; mixing root device beats with the film window mis-times the arrive/exit morph. |
| s13 | `T_EXIT 4.9→4.7515`, `MORPH 0.55→0.5333` | **Unclear — hold for C27/T4.1 re-anchor** (§4). | Root body begins its sphere morph later (4.9 s) over a longer 0.55 s window; probe's earlier, slightly shorter morph will not match if root timing ships. |

## 4. Unclear calls

1. **s12/s13 device beat constants (C27 window debt vs content).** `A_END/C_START/C_END` and `T_EXIT/MORPH` live inside mirror device files, which makes them look like (a) world timing, but their values encode the probe-local stale window (s12 99 f / 3.300 s, s13 165 f / 5.500 s vs committed 144 f / 4.800 s and 160 f / 5.3333 s; owners T3.1 / T4.1 per `delta-11-14.md`). The files alone do not say whether these seconds are a deliberate device retune or just the old probe clock; parked until the C27 re-anchor lands.
2. **s15 `hud.html` ink remap.** The remapped `--paper/--smoke` tokens sit in a mirror file but the file header declares itself probe-only; the committed night-ink layer is untouched. Whether the C24 system station-to-ink mapping adopts the probe's dark stand-in ink, or keeps root night ink on a scrim, is a mount-batch design call the sources here do not settle.
3. **head `camera.js` `LIFT_UP 4.6` vs root `3.55`.** The head camera copy is a stale snapshot missing root's boom/axes features; this one constant could be either a deliberate probe lift or a leftover from an older root value. Cannot distinguish from the files alone.
4. **s16 camera hash vs s13/s15.** Line content is identical; the byte/hash difference is EOL/whitespace encoding. Recorded as (c), but the exact encoding (CRLF vs LF) was not normalised for this audit.

## 5. First visible break if mounted now with no port

In film order the first drifted device slot is **s12** (root figure: 240 stars, higher opacities, root 99-frame beats and the ×1.45 up-left exit), but the most obvious world-content break is **s15**: mounting the root `voxel-world` drops the probe's small near-shore daylight pond for the larger, farther root pond on a darker dawn palette — the water shape and the world tone read wrong against the probe's arrive/hold stills immediately at s15's arrival.
