DUAL KNOB MANAGER v3.0
=====================
Windows 11 | Chrome or Edge | USB-C | firmware 11 | layer 1

KEEP THIS FOLDER. Extract every file from the ZIP and run Start.cmd.
The complete instruction guide is built into DualKnob.html (Instruction guide link).
If the default browser is not Chrome/Edge, open http://localhost:8767/DualKnob.html in Chrome/Edge while the command window is open. Python 3 is optional if opening the HTML directly works; otherwise install Python 3 for the localhost launcher. No external libraries or internet required for operation.

1. Close older configurators. Connect with a data-capable USB cable; select physical layer 1.
2. Connect & read; select the matching USB Composite Device. It reads 15 records and fills the seven control dropdowns with current settings.
3. Download a controller backup and keep it in this folder.
4. Choose any function per control, or load the Media & scroll preset. Use Save profile JSON to export your choices. Load a profile after connecting.
5. Apply changes & verify. A pre-change backup downloads automatically; only changed slots are written. Test changed controls physically.
6. Close the browser and command window. The controller stores settings internally.

Original working preset: single press play/pause; top rotate volume down/up;
top held + rotate previous/next track; bottom rotate scroll down/up, 2 steps.
Included profile: Original-Media-and-Scroll.json.

BACKUPS: Full raw capture of 15 records; restore limited to known slots 02–08.
Compatible with v2 and NextTrack Fix backups. Other eight slots are never written.
Use a downloaded known-good backup, not just the browser's last backup.
If a write fails, save diagnostic log, re-read/reconnect and restore or apply the
original preset. Do not flash firmware. A partial batch may already be saved.

TECHNICAL: VID 514C, PID 8850, report ID 3, 64 data bytes, firmware 11,
FF00/01 usage; slots 02–08; layer 1 only. Media verification accepts the firmware's
normalised header (00 02) and preserved unused tail; other records checked byte
for byte after each write. Key/wheel compare meaningful command fields.
Tested hardware functions: volume/play/pause/previous/next, wheel, A/B/X/Y.
Other commands marked * are not physically tested; supported by standard codes
and related protocol reference. Windows/application handling may vary.
Protocol reference: https://github.com/kriomant/ch57x-keyboard-tool/blob/master/src/keyboard/k8850_4x4.rs
Manager source is included. No telemetry, no external dependency, no firmware updates.
