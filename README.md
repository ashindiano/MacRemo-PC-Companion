<p align="center">
  <img alt="MacRemo Companion icon" width="128" height="128" src="https://github.com/user-attachments/assets/d9f0ae48-c2e6-4392-9337-930eacc16b75" />
</p>

<h1 align="center">MacRemo Companion</h1>

<p align="center">
  The Mac-side companion for the <strong>MacRemo</strong> iOS app — turn your iPhone into a remote control for your Mac.
</p>

---

## What it does

MacRemo Companion is a small menu bar app that runs quietly in the background and listens for commands from the MacRemo iPhone app, over either **Wi-Fi** or **Bluetooth**. Once paired, you can use your iPhone to:

- Play/pause, skip, and go back
- Adjust volume and screen brightness
- Switch between open apps (Cmd+Tab style)
- Navigate with arrow keys and Return
- Close the frontmost app
- Sleep the display or put the whole Mac to sleep
- Shut down the Mac

It sits in your menu bar — it doesn't open windows or take over your screen.

  <img  alt="MacRemo Companion's menu bar dropdown showing connection status and options" width="280" src="https://github.com/user-attachments/assets/3965d132-fb36-4595-8502-3231c7814dfd" />

## Getting the app

1. Grab the latest `MacRemoCompanion-<version>.dmg` from this repository's [Releases](../../releases) page.
2. Open the DMG and drag **MacRemo Companion** into your Applications folder.

   <img width="360"  alt="dmg-window" src="https://github.com/user-attachments/assets/7d6eb312-9f05-4a5c-b35c-4069fa395d83" />

4. The first time you open it, macOS will warn you it was downloaded from the internet — this is normal for apps outside the App Store. Click **Open**.

   <img alt="DMG window showing MacRemoCompanion.app next to the Applications folder shortcut" width="360" src="https://github.com/user-attachments/assets/977155a5-e6e5-47b1-a19d-c6d7aa45f446" />
    
5. It'll appear as an icon in your menu bar — it has no Dock icon or main window by design.
6. Install the **MacRemo** app on your iPhone and connect to this Mac.

📱 Get the iOS app: [MacRemo on the App Store](https://apps.apple.com/app/id0000000000) <sub>(link coming soon)</sub>

The app is signed and notarized by Apple, so beyond the one-time Gatekeeper prompt above, macOS won't block it from opening.

## Permissions it asks for, and why

macOS keeps each of these separate on purpose — Companion only asks for what a given feature actually needs, and each can be granted or revoked independently in **System Settings → Privacy & Security**.

| Permission | Why Companion needs it | When you're asked |
|---|---|---|
| **Local Network** | So your iPhone can find and talk to this Mac over Wi-Fi. Companion advertises itself on your network and runs a small local server your iPhone connects to — nothing leaves your home network. | The first time an iPhone connects over Wi-Fi |
| **Bluetooth** | Same idea as Local Network, but for pairing over Bluetooth instead of Wi-Fi — useful if you'd rather not use Wi-Fi, or your Mac and iPhone aren't on the same network. | The first time an iPhone connects over Bluetooth |
| **Accessibility** | Play/pause, volume, brightness, arrow keys, and app-switching all work by simulating real key presses — the same mechanism any keyboard shortcut uses. macOS requires apps to be explicitly trusted before they can do this. | Right after you first launch the app |
| **Automation (Apple Events)** | Sleeping and shutting down the Mac go through macOS's own system scripting interface, the standard way any app triggers those actions. | The first time you sleep or shut down from your iPhone |

For example, Accessibility and Bluetooth each show their own explicit prompt the first time they're needed:

<img  alt="macOS Accessibility Access and Bluetooth permission prompts for MacRemoCompanion.app" width="600" src="https://github.com/user-attachments/assets/210f42bf-a7c6-4916-91ea-f3ddcfb822f3" />

If you dismiss or miss any of these prompts, open the app's menu bar icon → **Setup Help…** for a summary and a direct link into the right Settings pane, or go to **System Settings → Privacy & Security** and add MacRemo Companion under **Local Network**, **Bluetooth**, **Accessibility**, and **Automation** yourself — each shows up as its own toggle:

<img width="360" alt="MacRemoCompanion toggle switched on in System Settings" src="https://github.com/user-attachments/assets/774802f3-c853-40b0-a289-b07b3f501df5" />

Companion never requests more than these four — it doesn't need Full Disk Access, Screen Recording, or anything beyond what's listed above.

## Other things worth knowing

- **Start at Login** — toggle this from the menu bar icon if you want Companion running automatically after every restart.
- Companion doesn't collect, store, or transmit any data beyond the commands your iPhone sends it directly on your local network.
- To quit, use **Quit** from the menu bar icon.
