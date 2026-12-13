# LAN Device Test Checklist

> **Purpose:** prepare a repeatable, owner-run verification of the PC/NAS host, TV browser, and two smartphone controllers. This document is a procedure and blank record only; no physical device was accessed while preparing it.
>
> **Safety boundary:** run only on a trusted private Wi-Fi/LAN. Do not expose the unauthenticated prototype to the public internet. Do not record names, room codes, SSIDs, IP addresses, MAC addresses, serial numbers, account identifiers, screenshots containing private data, or other personal identifiers. Use device classes and OS/browser major versions only.

## 1. Scope and prerequisites

- [ ] Use a PC or NAS under the owner's control as the LAN host.
- [ ] Put the host, TV browser, and two smartphones on the same trusted private network.
- [ ] Confirm the host has the project checkout and a supported Node.js runtime.
- [ ] Ensure the host has sufficient free local storage for its checkpoint directory.
- [ ] Keep the host firewall limited to the trusted private network; do not create public port forwarding.
- [ ] Do not install paid services, cloud relays, browser extensions, or additional dependencies for this test.
- [ ] Do not share the temporary room code outside the local test.

## 2. Start the host

1. On the host, install the repository's locked dependencies with `npm ci`.
2. Start the local host with `npm run lan:serve`. This script builds the static client and starts the LAN host.
3. Confirm the host reports its listener on port `4173` and that the checkpoint directory is local to the host.
4. From the TV browser, open `http://<host-private-address>:4173/`. Substitute the host's private LAN address locally; do not write it into this record.
5. On the TV, create a LAN room. Treat the displayed room code as temporary and do not record it.

## 3. Connect the two smartphones

1. On smartphone 1 and smartphone 2, open `http://<host-private-address>:4173/?screen=controller`.
2. Select **Wi-Fi LAN 연결**, enter the temporary TV room code, and connect.
3. Confirm both controllers appear in the TV participant roster.
4. Confirm each phone receives a distinct player identity/slot and that reconnecting the same browser profile does not create an unintended duplicate participant.
5. Assign player slots from the TV only if needed. Confirm the roster reflects the assignment.

## 4. Functional test cases

| ID | Scenario | Procedure | Expected result | Pass |
|---|---|---|---|---|
| LAN-01 | Host and TV reachability | Open the TV screen from the host's private LAN address. | TV page loads; no cloud service is required. | [ ] |
| LAN-02 | Two controller joins | Join from both phones using the temporary room code. | TV roster shows two connected controllers. | [ ] |
| LAN-03 | Turn authorization | On the active phone, submit one valid roll; try a roll from the non-active phone. | Active roll is acknowledged and shown on TV; out-of-turn input is rejected/disabled. | [ ] |
| LAN-04 | Frame progression | Complete both balls for each player. | Active player and frame advance consistently on TV and both phones. | [ ] |
| LAN-05 | Tenth-frame bonus | Play a spare and a strike through the tenth-frame bonus deliveries. | Bonus deliveries are accepted only when earned; scorecard marks and totals update. | [ ] |
| LAN-06 | Game completion | Complete the tenth frame for every player. | TV announces final state; controller roll controls are disabled. | [ ] |
| LAN-07 | Reconnect | Close and reopen one controller tab or briefly disconnect that phone from the private Wi-Fi, then reconnect. | Reconnect uses the same browser profile identity; roster and current game state recover without duplicate rolls. | [ ] |
| LAN-08 | Host restart recovery | Leave the room active; stop the host without pressing the TV's **LAN 방 닫기** control, restart the host, then reconnect. | TV and controllers reconnect using the saved room code; checkpoint recovery status is reported accurately and the restored state matches the last confirmed checkpoint. | [ ] |
| LAN-09 | Checkpoint/history integrity | After the test, run the read-only `npm run lan:backup -- history:verify` on the host. | Verification succeeds; checkpoint and append-only JSONL history remain intact. Do not edit or delete either file. | [ ] |
| LAN-10 | Same-device preview boundary | Open TV and controller preview in the same browser profile, then compare with a second device. | BroadcastChannel preview works only in the same device/profile; cross-device play uses LAN WebSocket. | [ ] |
| LAN-11 | Motion permission fallback | Deny or leave motion permission unavailable; use touch controls. | Touch remains usable; no permission bypass or repeated prompt loop. | [ ] |
| LAN-12 | Reduced motion | Enable the browser/OS reduced-motion preference and perform a roll. | Decorative ball/pin motion is suppressed; score and turn behavior are unchanged. | [ ] |

## 5. Result record (fill only after an actual test)

| Field | Value |
|---|---|
| Test date (local date only) | |
| Host class (PC or NAS) | |
| Host OS major version | |
| TV browser name + major version | |
| Phone 1 OS/browser major version | |
| Phone 2 OS/browser major version | |
| Network topology (e.g. same private Wi-Fi) | |
| LAN-01 through LAN-12 results | |
| Reconnect duration (approximate seconds) | |
| Host restart recovery result | |
| Read-only history verification result | |
| Non-sensitive observations / failure codes | |

**Do not record:** personal names, room code, SSID, private/public IP, MAC, serial/device IDs, account IDs, phone numbers, exact location, or screenshots containing them.

## 6. Evidence and reporting rules

- Mark each test as pass, fail, blocked, or not run; do not infer a pass from another test.
- Record only the device class and coarse software versions needed to reproduce a compatibility issue.
- Separate automated CI results from physical-device results.
- A browser load test does not prove WebSocket reconnect, checkpoint recovery, or controller authorization.
- If any test fails, preserve the checkpoint and append-only JSONL history. Record the symptom and non-sensitive error category; do not delete data to make the test pass.
- Do not claim general device compatibility from a single configuration.
