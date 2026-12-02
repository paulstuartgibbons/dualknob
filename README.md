# Dual Knob Manager v3.0

Local USB HID configuration utility for stacked dual-ring rotary controllers (VID `514C`, PID `8850`, firmware 11, layer 1).

## Usage

Download or clone the repository, retain the entire source folder, and run `Start.cmd` on Windows. Use Chrome or Edge and a data-capable USB-C cable. Connect and read the controller, download a backup, select assignments or a preset, then apply and verify. The settings are saved on the controller; no background service is required.

See `README.txt` and the built-in instruction guide for details. `TESTING.txt` records validation and limitations. The original media-and-scroll profile is supplied as JSON. The earlier targeted tools were tested on physical hardware; the consolidated v3 application was tested with simulated HID, not physically tested. Extra keyboard shortcuts remain experimental.

The tool writes only mapped slots 02–08. Do not flash firmware. Keep a known-good backup outside the browser.
