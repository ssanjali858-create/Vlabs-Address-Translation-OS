# Carry Skip Adder: Virtual Lab

An interactive virtual lab for the Carry Skip (Carry Bypass) Adder.

**Live demo:** https://vlabs-carry-skip-adder.vercel.app

## How to run it

You can run this lab on your own computer in one of two ways. No installation or build step is needed.

### Option 1: Open the file (easiest)

1. Download the project and **extract the zip** to a folder. Do not open `index.html` from inside the zip.
2. Double-click `index.html`. It opens in your browser (Chrome, Edge or Firefox).

### Option 2: Run a local server

1. Open a terminal in the project folder:
   ```
   cd EEM713-carry-skip-adder-vlab
   ```
2. Start a server:
   ```
   python3 -m http.server 8000
   ```
3. Open http://localhost:8000 in your browser.

## How to use the simulator

1. Click **Simulation** in the left menu.
2. Enter two binary numbers, **A** and **B** (only 0s and 1s).
3. Choose the adder width, block size and carry-in.
4. Press **Run simulation**.
5. Use **Next step** or **Play animation** to watch the signals bit by bit.

> An internet connection is needed to display the equations and fonts. The simulator itself works offline.
