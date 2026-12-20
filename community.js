/* Community builds shown on the home page. Each build is reviewed before it is added here.
   match: "named" = the builder named it, "identified" = identified from the photo, "none" = not identified yet (no link). */
window.COMMUNITY = [
  {
    id: "henrys-build",
    build: "Henry's build",
    gun: "Matrix \"Calico Jack\" Metal M4 AEG",
    handle: "Hgswerd",
    added: "2026-12-20",
    photo: "community/henrys-build/full.webp",
    photos: [
      { src: "community/henrys-build/optic.webp", label: "Red dot" },
      { src: "community/henrys-build/muzzle.webp", label: "Muzzle and laser" },
      { src: "community/henrys-build/mag.webp", label: "Mag" }
    ],
    parts: [
      { slot: "Gun", name: "Matrix \"Calico Jack\" Metal M4 AEG", store: "Evike", url: "https://www.evike.com/products/21567/Matrix-Calico-Jack-Metal-M4-Airsoft-AEG-Rifle-w-M-LOK-Handguard-and-MOSFET-Model-Carbine-Advanced-Receiver/", match: "named" },
      { slot: "Red dot", name: "SIG Sauer AIR red dot sight", store: "Evike", price: 59, url: "https://www.evike.com/products/105330/SIG-Sauer-AIR-R5-MRD-Mini-Red-Dot-Sight/", match: "named" },
      { slot: "Suppressor", name: "Angel Custom HIVE mock suppressor (14mm CCW)", store: "Evike", url: "https://evike.com/products/64804", match: "identified" },
      { slot: "Laser", name: "Matrix mock PEQ-15 LA-5 battery box with laser (tan)", store: "Evike", url: "https://www.evike.com/products/95319/Matrix-Mock-PEQ-15-LA-5-Battery-Box-w-Green-Laser-Color-Tan/", match: "identified" },
      { slot: "Mag", name: "Poseidon 180rd mid-cap M4 mag (tan)", store: "Evike", url: "https://evike.com/products/67567", match: "identified" },
      { slot: "Stock", name: "Black M4 stock", match: "none" }
    ]
  }
];
