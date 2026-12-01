// Albums for studio.html. Pick one from the "Album" menu on the page.
// Local files (optional): tracks/<album>/<NN Title>.mp3. Each song plays its MP3 when the file is there, else streams from Suno.
// Order = the order the songs were made (track 1 first). Side A = take 1, Side B = take 2.
window.ALBUMS = {
  "Norg After Hours (Side A)": [
    "01 Lanterns over the Cove.mp3",
    "02 Sea Charts by Candlelight.mp3",
    "03 Smuggler's Lullaby.mp3",
    "04 Moonlight on the Moorings.mp3",
    "05 Gulls at Low Tide.mp3",
    "06 The Captain's Daughter.mp3",
    "07 Rum and Rope Swing.mp3",
    "08 Tide-Worn Planks.mp3",
    "09 Compass Points Home.mp3",
    "10 Last Watch on the Crow's Nest.mp3",
  ],
  "Norg After Hours (Side B)": [
    "01 Lanterns over the Cove.mp3",
    "02 Sea Charts by Candlelight.mp3",
    "03 Smuggler's Lullaby.mp3",
    "04 Moonlight on the Moorings.mp3",
    "05 Gulls at Low Tide.mp3",
    "06 The Captain's Daughter.mp3",
    "07 Rum and Rope Swing.mp3",
    "08 Tide-Worn Planks.mp3",
    "09 Compass Points Home.mp3",
    "10 Last Watch on the Crow's Nest.mp3",
  ],
  "Norg Black Tide (Side A)": [
    "01 Black Tide Rising.mp3",
    "02 Hoist the Grapples.mp3",
    "03 Wreckers' Lantern.mp3",
    "04 Galley Drum.mp3",
    "05 The Sunken Bell.mp3",
    "06 Tavern Brawl in Norg.mp3",
    "07 Storm off the Elshimo Coast.mp3",
    "08 Salt in the Wounds.mp3",
    "09 Cutlass and Compass.mp3",
    "10 Dawn over the Pirate Cove.mp3",
  ],
  "Norg Black Tide (Side B)": [
    "01 Black Tide Rising.mp3",
    "02 Hoist the Grapples.mp3",
    "03 Wreckers' Lantern.mp3",
    "04 Galley Drum.mp3",
    "05 The Sunken Bell.mp3",
    "06 Tavern Brawl in Norg.mp3",
    "07 Storm off the Elshimo Coast.mp3",
    "08 Salt in the Wounds.mp3",
    "09 Cutlass and Compass.mp3",
    "10 Dawn over the Pirate Cove.mp3",
  ],
};

window.TRACKS = [];

// Suno song ids, same order as ALBUMS (track 01 first). With no local MP3s, studio.html streams these
// through Suno's embedded player (works for signed-out visitors too). sec = length, used to auto-advance.
window.SUNO = {
  "Norg After Hours (Side A)": [
    { title: "Lanterns over the Cove", id: "ab3602da-baf2-4bef-b005-1b68d41b71bc", sec: 183 },
    { title: "Sea Charts by Candlelight", id: "6abe8394-bb6b-4b93-92bd-1b889a8b9388", sec: 193 },
    { title: "Smuggler's Lullaby", id: "f75a65ce-2186-4a26-99bd-c7af313d0e46", sec: 198 },
    { title: "Moonlight on the Moorings", id: "ca2626bd-0b18-479b-997e-8bcca1ad73b0", sec: 188 },
    { title: "Gulls at Low Tide", id: "84b809e9-a0b9-4d33-8165-afa9a8dd8ddf", sec: 116 },
    { title: "The Captain's Daughter", id: "8d0c932b-4c26-493a-b74c-8f8d7caa3113", sec: 177 },
    { title: "Rum and Rope Swing", id: "f18a1ebf-fcc2-4e2d-8dfa-26ec63eb3414", sec: 168 },
    { title: "Tide-Worn Planks", id: "89452819-f654-4f08-8cc1-d14255501a11", sec: 189 },
    { title: "Compass Points Home", id: "e56e4186-3aed-4279-9ce9-53575c5fc788", sec: 181 },
    { title: "Last Watch on the Crow's Nest", id: "6f8db58f-5a87-47cd-a1ee-5c93e0ec66ee", sec: 199 },
  ],
  "Norg After Hours (Side B)": [
    { title: "Lanterns over the Cove", id: "375fc1a8-7aa0-4b59-91ef-fff5b65530aa", sec: 169 },
    { title: "Sea Charts by Candlelight", id: "5d5c69e1-f638-435c-8b71-f08a4061bc5f", sec: 193 },
    { title: "Smuggler's Lullaby", id: "08155bda-efed-4e5f-9f2c-b732fb8d4946", sec: 183 },
    { title: "Moonlight on the Moorings", id: "36a206c8-f29a-44c6-9da4-a1cd31370e6b", sec: 154 },
    { title: "Gulls at Low Tide", id: "d21eaf5b-fd53-4cf4-b92b-8865fa151c58", sec: 168 },
    { title: "The Captain's Daughter", id: "c7a00aa9-8c42-4548-b223-b46a2815f863", sec: 183 },
    { title: "Rum and Rope Swing", id: "fdb2b8cb-308b-4d4f-a637-af292344c576", sec: 153 },
    { title: "Tide-Worn Planks", id: "00afb2b8-b1aa-4057-80a7-c445f56da7a2", sec: 214 },
    { title: "Compass Points Home", id: "feb91a0b-2128-4edd-82e3-9465bf2b765a", sec: 187 },
    { title: "Last Watch on the Crow's Nest", id: "b334c7bb-f63c-4188-bb06-b06241da7313", sec: 194 },
  ],
  "Norg Black Tide (Side A)": [
    { title: "Black Tide Rising", id: "2546fca8-97eb-4542-b27c-acb1b2024740", sec: 165 },
    { title: "Hoist the Grapples", id: "a99a78a3-ef4f-489f-8cef-d4c32551a860", sec: 130 },
    { title: "Wreckers' Lantern", id: "8361475b-4662-4e95-8cdc-7dd42c484e16", sec: 202 },
    { title: "Galley Drum", id: "2bb044d1-fd16-4af3-818e-5dd57e0dae32", sec: 128 },
    { title: "The Sunken Bell", id: "6fd24f31-76d6-4ba0-baaf-f3f1d7ccfb70", sec: 208 },
    { title: "Tavern Brawl in Norg", id: "a313361b-8ee5-4779-9717-ca4dd25929a7", sec: 124 },
    { title: "Storm off the Elshimo Coast", id: "52ef7634-1cd5-4b6e-9445-aa0ca6214423", sec: 173 },
    { title: "Salt in the Wounds", id: "29d51db0-e9b5-45b0-9c5d-b038bda15ddd", sec: 198 },
    { title: "Cutlass and Compass", id: "7f3ec654-bcba-47eb-8057-d336e53981a8", sec: 126 },
    { title: "Dawn over the Pirate Cove", id: "443c3ebb-099a-4b20-8a37-67d3df84026c", sec: 168 },
  ],
  "Norg Black Tide (Side B)": [
    { title: "Black Tide Rising", id: "9c639bdd-562e-49eb-8489-0e964e6ebf91", sec: 179 },
    { title: "Hoist the Grapples", id: "f235674f-9d62-4fd6-aa95-af85a300fbdc", sec: 97 },
    { title: "Wreckers' Lantern", id: "f9013a9b-1af9-4eec-8c32-3ef18b9a9483", sec: 203 },
    { title: "Galley Drum", id: "bfc03a9d-a02a-4e18-bbae-8b2102d64fb2", sec: 129 },
    { title: "The Sunken Bell", id: "c5c503b9-d437-4525-91de-ee379b79906d", sec: 203 },
    { title: "Tavern Brawl in Norg", id: "13258069-7389-49dc-bb9d-52f06d4fbdc0", sec: 121 },
    { title: "Storm off the Elshimo Coast", id: "f678f577-3fb9-4ac5-a653-bd28ac00cf9c", sec: 146 },
    { title: "Salt in the Wounds", id: "af4abe35-8d28-4da8-870c-db60be1c1a72", sec: 212 },
    { title: "Cutlass and Compass", id: "f4dbf69d-72a7-4d3f-a5d7-fa6d426e3f2f", sec: 120 },
    { title: "Dawn over the Pirate Cove", id: "0f73367c-1350-4784-876d-2267534ef7cc", sec: 175 },
  ],
};

// Private Suno playlists (Suno lists them newest-first).
window.SUNO_PLAYLISTS = {
  "Norg After Hours (Side A)": "f6b5f173-c986-4076-aa5d-0c49873c488c",
  "Norg After Hours (Side B)": "b4f372f7-dd5b-4d80-97be-88815d66bcc8",
  "Norg Black Tide (Side A)": "9e303eeb-a191-4126-ad33-85fef60d9ed8",
  "Norg Black Tide (Side B)": "af418918-e63c-4460-8c0c-18c7af9fcdf6",
};
