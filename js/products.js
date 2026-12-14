/* ==========================================================
   FIREHAWK PRODUCT CATALOGUE
   Edit this file to add, remove or change products.
   - category: phone | tablet | laptop | server | switch
   - image:    official product photo (optional).
   - render:   large cut-out image (transparent WebP/PNG) shown in the
               product series explorer and the specs popup. The current
               renders are AI-generated studio images made for this demo:
               replace them with official renders before going live.
               If both fail to load, a built-in illustration is shown.
   - placeholder: true = demo model, specs need client confirmation
   ========================================================== */
window.FIREHAWK_PRODUCTS = [
  {
    id: "fp-601", name: "FP-601", category: "phone", label: "Rugged Android Handheld",
    image: "https://firehawkrugged.com/images/fp-601.png",
    render: "https://d8j0ntlcm91z4.cloudfront.net/user_3NThN6PVo0bBCX9zVtQNu1iC6AL/hf_20261214_203929_db5a6d11-7e6d-4c2f-9e67-9a0eaf1f0fe5.webp",
    desc: "A pocketable 6.58\" Android rugged handheld with a full-shift, user-removable battery for soldiers, patrols and field crews.",
    highlights: ["6.58\"", "IP67", "810G"],
    specs: { Display: "6.58\" multi-touch", OS: "Android", Protection: "IP67, MIL-STD-810G", Battery: "Full-shift, user-removable", Options: "Barcode reader" }
  },
  {
    id: "fp-660", name: "FP-660", category: "phone", label: "Rugged Night-Vision Handheld",
    image: "https://firehawkrugged.com/images/FP-660.png",
    render: "https://d8j0ntlcm91z4.cloudfront.net/user_3NThN6PVo0bBCX9zVtQNu1iC6AL/hf_20261214_203929_455a7f3f-c6d1-4eb7-b2a0-2dd7a81bb7ef.webp",
    desc: "IP68 sealed 6.6\" handheld with a high-resolution night-vision camera, built for night operations and surveillance.",
    highlights: ["6.6\"", "IP68", "Night vision"],
    specs: { Display: "6.6\"", Camera: "High-resolution with night vision", Protection: "IP68, MIL-STD-810G", Options: "Vehicle dock" }
  },
  {
    id: "ft-810", name: "FT-810", category: "tablet", label: "8\" Rugged Android Tablet",
    image: "https://firehawkrugged.com/images/ft-810.png",
    render: "https://d8j0ntlcm91z4.cloudfront.net/user_3NThN6PVo0bBCX9zVtQNu1iC6AL/hf_20261214_203929_f969a75f-936b-4f73-95f0-6d51c426713b.webp",
    desc: "Compact 8\" tablet with dual SIM voice, external GPS/SIM antenna and a 4096-level digitiser. Ideal as a drone ground control screen.",
    highlights: ["8\"", "IP65", "Dual SIM"],
    specs: { Display: "8\"", OS: "Android", Protection: "IP65, MIL-STD-810G", Connectivity: "Dual SIM, voice calling, external GPS/SIM antenna", Input: "Digitiser, 4096 pressure levels", Options: "GJ vehicle dock" }
  },
  {
    id: "ft-101", name: "FT-101", category: "tablet", label: "10\" Rugged Android Tablet",
    image: "https://firehawkrugged.com/images/FT-101.png",
    render: "https://d8j0ntlcm91z4.cloudfront.net/user_3NThN6PVo0bBCX9zVtQNu1iC6AL/hf_20261214_204503_204cccee-0bb0-487e-a80e-f0d2e6b8773c.webp",
    desc: "10\" Android workhorse for battlefield management, mapping and vehicle-mounted dispatch.",
    highlights: ["10\"", "IP65", "Vehicle dock"],
    specs: { Display: "10\"", OS: "Android", Protection: "IP65, MIL-STD-810G", Connectivity: "Dual SIM, voice calling, external GPS/SIM antenna", Options: "Vehicle dock" }
  },
  {
    id: "ft-151", name: "FT-151", category: "tablet", label: "10.1\" Rugged Windows Tablet",
    image: "https://firehawkrugged.com/images/FT-151.jpg",
    render: "https://d8j0ntlcm91z4.cloudfront.net/user_3NThN6PVo0bBCX9zVtQNu1iC6AL/hf_20261214_204212_1b4804b7-ad1e-456e-a853-34e336b9cf7a.webp",
    desc: "Full Windows in a sealed 10.1\" chassis with an integrated fingerprint scanner for secure defence and enterprise apps.",
    highlights: ["10.1\"", "Windows", "Fingerprint"],
    specs: { Display: "10.1\"", OS: "Windows", Protection: "IP65, MIL-STD-810G", Security: "Integrated fingerprint scanner", Options: "Barcode reader" }
  },
  {
    id: "fl-140", name: "FL-140", category: "laptop", label: "14\" Fully Rugged Laptop", placeholder: true,
    image: "",
    render: "https://d8j0ntlcm91z4.cloudfront.net/user_3NThN6PVo0bBCX9zVtQNu1iC6AL/hf_20261214_204211_f6b93b6b-e541-47c8-b1ee-4dcc60b5358b.webp",
    desc: "Fully rugged 14\" laptop with sunlight-readable display, hot-swap batteries and military connectors for command posts and vehicles.",
    highlights: ["14\"", "IP65", "Hot-swap"],
    specs: { Display: "14\" sunlight-readable touch", OS: "Windows / Linux", Protection: "IP65, MIL-STD-810G", Battery: "Dual hot-swappable", Ports: "Serial, LAN, USB-C, optional MIL connectors" }
  },
  {
    id: "fl-2in1", name: "FL-12X", category: "laptop", label: "12\" Rugged 2-in-1", placeholder: true,
    image: "",
    render: "https://d8j0ntlcm91z4.cloudfront.net/user_3NThN6PVo0bBCX9zVtQNu1iC6AL/hf_20261214_204213_ea04f56e-1dd0-4955-bb62-8b6fc058beb0.webp",
    desc: "Detachable 12\" rugged 2-in-1 that switches from keyboard laptop to handheld tablet in the field.",
    highlights: ["12\"", "2-in-1", "IP65"],
    specs: { Display: "12\" detachable touch", OS: "Windows", Protection: "IP65, MIL-STD-810G", Security: "TPM 2.0, fingerprint" }
  },
  {
    id: "fs-2u", name: "FS-2U", category: "server", label: "Short-Depth Rugged Server", placeholder: true,
    image: "",
    render: "https://d8j0ntlcm91z4.cloudfront.net/user_3NThN6PVo0bBCX9zVtQNu1iC6AL/hf_20261214_204212_1cc0c289-89cb-4fd1-b3e4-5a8fff561847.webp",
    desc: "Short-depth 2U rugged server for shelters, vehicles and naval racks, with shock-isolated storage and wide-temperature components.",
    highlights: ["2U", "Shock-isolated", "Wide-temp"],
    specs: { "Form factor": "2U short-depth rack", Storage: "Removable encrypted SSD canisters", Power: "Redundant AC/DC (MIL-STD-1275 / 704 options)", Environment: "MIL-STD-810G, MIL-STD-461 options" }
  },
  {
    id: "fs-edge", name: "FS-E1", category: "server", label: "Rugged Edge Compute Box", placeholder: true,
    image: "",
    render: "https://d8j0ntlcm91z4.cloudfront.net/user_3NThN6PVo0bBCX9zVtQNu1iC6AL/hf_20261214_204503_bf8a4be7-ce28-4842-ac96-df07b796a11a.webp",
    desc: "Fanless sealed edge computer for drones, ground stations and unmanned vehicles, with GPU options for on-board AI.",
    highlights: ["Fanless", "IP67", "GPU option"],
    specs: { Cooling: "Fanless conduction", Protection: "IP67", Compute: "x86 or ARM with GPU/AI accelerator option", Connectors: "MIL-DTL-38999 circular" }
  },
  {
    id: "fw-16", name: "FW-16", category: "switch", label: "Rugged Managed Ethernet Switch", placeholder: true,
    image: "",
    render: "https://d8j0ntlcm91z4.cloudfront.net/user_3NThN6PVo0bBCX9zVtQNu1iC6AL/hf_20261214_204503_0bcd87e8-29dc-4eea-b447-c6186606564d.webp",
    desc: "16-port managed Layer 2/3 switch, sealed for vehicles, ships and tactical networks.",
    highlights: ["16-port", "L2/L3", "IP67"],
    specs: { Ports: "16 × Gigabit, 2 × 10G uplinks", Management: "Layer 2/3, VLAN, QoS", Protection: "IP67, MIL-STD-810G", Connectors: "MIL circular" }
  },
  {
    id: "fw-8poe", name: "FW-8P", category: "switch", label: "Rugged PoE Switch", placeholder: true,
    image: "",
    render: "https://d8j0ntlcm91z4.cloudfront.net/user_3NThN6PVo0bBCX9zVtQNu1iC6AL/hf_20261214_204503_e9cfdd06-a71f-4327-af46-ef13c2c7ea37.webp",
    desc: "Compact 8-port PoE+ switch to power cameras, radios and sensors on patrol vehicles and remote posts.",
    highlights: ["8-port", "PoE+", "Compact"],
    specs: { Ports: "8 × Gigabit PoE+", Input: "Wide-range DC", Protection: "IP67, MIL-STD-810G" }
  }
];

window.FIREHAWK_CATEGORY_LABEL = {
  phone: "Rugged Phone", tablet: "Rugged Tablet", laptop: "Rugged Laptop", server: "Rugged Server", switch: "Rugged Switch"
};

/* Built-in line-art illustrations used when there is no product photo */
window.FIREHAWK_ILLUSTRATION = {
  phone: '<svg viewBox="0 0 200 200"><rect x="64" y="20" width="72" height="160" rx="16" class="i-shell"/><rect x="56" y="14" width="22" height="22" rx="8" class="i-bump"/><rect x="122" y="14" width="22" height="22" rx="8" class="i-bump"/><rect x="56" y="164" width="22" height="22" rx="8" class="i-bump"/><rect x="122" y="164" width="22" height="22" rx="8" class="i-bump"/><rect x="74" y="38" width="52" height="104" rx="4" class="i-screen"/><circle cx="100" cy="158" r="6" class="i-line"/></svg>',
  tablet: '<svg viewBox="0 0 200 200"><rect x="22" y="44" width="156" height="112" rx="16" class="i-shell"/><rect x="14" y="36" width="26" height="26" rx="9" class="i-bump"/><rect x="160" y="36" width="26" height="26" rx="9" class="i-bump"/><rect x="14" y="138" width="26" height="26" rx="9" class="i-bump"/><rect x="160" y="138" width="26" height="26" rx="9" class="i-bump"/><rect x="40" y="58" width="120" height="84" rx="4" class="i-screen"/></svg>',
  laptop: '<svg viewBox="0 0 200 200"><rect x="38" y="40" width="124" height="86" rx="10" class="i-shell"/><rect x="50" y="52" width="100" height="62" rx="3" class="i-screen"/><path d="M24 132h152l-10 26H34Z" class="i-shell"/><rect x="88" y="160" width="24" height="8" rx="3" class="i-bump"/><rect x="30" y="34" width="18" height="18" rx="6" class="i-bump"/><rect x="152" y="34" width="18" height="18" rx="6" class="i-bump"/></svg>',
  server: '<svg viewBox="0 0 200 200"><rect x="20" y="62" width="160" height="34" rx="5" class="i-shell"/><rect x="20" y="104" width="160" height="34" rx="5" class="i-shell"/><rect x="10" y="58" width="12" height="84" rx="3" class="i-bump"/><rect x="178" y="58" width="12" height="84" rx="3" class="i-bump"/><g class="i-led"><circle cx="40" cy="79" r="3"/><circle cx="52" cy="79" r="3"/><circle cx="40" cy="121" r="3"/></g><path d="M80 72v14M92 72v14M104 72v14M116 72v14M80 114v14M92 114v14M104 114v14M116 114v14" class="i-line"/></svg>',
  switch: '<svg viewBox="0 0 200 200"><rect x="18" y="74" width="164" height="52" rx="8" class="i-shell"/><rect x="10" y="68" width="18" height="18" rx="6" class="i-bump"/><rect x="172" y="68" width="18" height="18" rx="6" class="i-bump"/><rect x="10" y="114" width="18" height="18" rx="6" class="i-bump"/><rect x="172" y="114" width="18" height="18" rx="6" class="i-bump"/><g class="i-port"><rect x="38" y="90" width="12" height="10" rx="2"/><rect x="56" y="90" width="12" height="10" rx="2"/><rect x="74" y="90" width="12" height="10" rx="2"/><rect x="92" y="90" width="12" height="10" rx="2"/><rect x="110" y="90" width="12" height="10" rx="2"/><rect x="128" y="90" width="12" height="10" rx="2"/></g><g class="i-led"><circle cx="152" cy="95" r="3"/><circle cx="164" cy="95" r="3"/></g></svg>'
};
