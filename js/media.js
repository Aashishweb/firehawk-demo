/* ==========================================================
   FOOTAGE: landing film + Test Lab (generated with Higgsfield)
   video / poster: URLs or local paths. To host the files yourself,
   download them into assets/media/ and change the paths, e.g.
   video: "assets/media/lab-drop.mp4".
   telemetry: label + fixed value, or from/to numbers that count
   along with the clip.
   ========================================================== */
(function () {
  var CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3NThN6PVo0bBCX9zVtQNu1iC6AL/";

  /* Landing film: plays in order, then loops. tab = button label,
     place + meta = caption shown at the bottom of the hero. */
  window.FIREHAWK_HERO = [
    {
      tab: "Army", place: "Forward post, Ladakh",
      meta: "4,300 m and \u221218 \u00b0C. Battlefield maps on the FT-101 rugged tablet.",
      video: CDN + "hf_20261214_202054_61fb0010-f833-4374-a962-298461788111.mp4",
      poster: CDN + "hf_20261214_201935_61c3c49c-2dce-4c31-96be-3bf30383e730.png"
    },
    {
      tab: "Navy", place: "Frigate bridge, Arabian Sea",
      meta: "Night watch in rain and salt spray. Radar picture on the FT-101.",
      video: CDN + "hf_20261214_202054_6cc0ce88-0f92-469d-aff4-9a8966e8b123.mp4",
      poster: CDN + "hf_20261214_201934_bdff6767-203a-4b7f-bbec-82d38b459683.png"
    },
    {
      tab: "Drones", place: "UAV launch site, Thar Desert",
      meta: "Heat and blowing sand. Live drone feed on the FT-101.",
      video: CDN + "hf_20261214_202459_8833904b-9800-4328-b400-a0730fe17ec1.mp4",
      poster: CDN + "hf_20261214_201934_50097053-e552-417d-9499-b14dfeb500e9.png"
    }
  ];

  window.FIREHAWK_TESTS = [
    {
      id: "drop", title: "Drop test", spec: "MIL-STD-810G, onto concrete",
      desc: "Dropped onto concrete. The corner bumpers absorb the shock and the display keeps running.",
      video: CDN + "hf_20261214_200847_ab3ba1d7-ad2c-433a-bee0-2449596a49b8.mp4",
      poster: CDN + "hf_20261214_200659_9df1d3ad-02d7-45ea-9acf-4c9f44eca519.png",
      telemetry: [{ label: "Drop height", value: "1.2 m" }, { label: "Shock", value: "Absorbed" }, { label: "Display", value: "Operational" }]
    },
    {
      id: "fire", title: "Thermal stress", spec: "Heat and flame exposure",
      desc: "Surrounded by heat and flame, the sealed chassis keeps systems online.",
      video: CDN + "hf_20261214_200847_a2006b3b-ac1f-490f-886e-ede03d8d58fe.mp4",
      poster: CDN + "hf_20261214_200734_cfeb8ccd-3448-44eb-b50e-41f5240f8c9e.png",
      telemetry: [{ label: "Flame exposure", from: 0, to: 6, unit: " s", fixed: 1 }, { label: "Chassis", value: "Sealed" }, { label: "Systems", value: "Online" }]
    },
    {
      id: "water", title: "Submersion", spec: "IP68 dust and water sealing",
      desc: "Monsoon rain, river crossings, full submersion. Sealed ports keep water out.",
      video: CDN + "hf_20261214_201023_de06be82-7e8f-4e1c-b0c5-404d38c2a298.mp4",
      poster: CDN + "hf_20261214_200658_8d855214-ee8d-4fef-a17a-4e0aff3a9ef5.png",
      telemetry: [{ label: "Submerged", from: 0, to: 6, unit: " s", fixed: 1 }, { label: "Seals", value: "Intact" }, { label: "Touch", value: "Wet mode" }]
    },
    {
      id: "missile", title: "Missile launch", spec: "Launch control in the field",
      desc: "Runs launch-control software beside the launcher, through blast, smoke and vibration.",
      video: CDN + "hf_20261214_201023_b3899ebe-08c8-44a5-b1c6-d2fd8aa4a2ae.mp4",
      poster: CDN + "hf_20261214_200659_6344d836-68c2-4a41-9982-9e54aaced408.png",
      telemetry: [{ label: "Altitude", from: 0, to: 2400, unit: " m" }, { label: "Link", value: "Locked" }, { label: "Fire command", value: "Sent" }]
    },
    {
      id: "radar", title: "Radar ops", spec: "Air defence and border watch",
      desc: "Docked in an armoured vehicle at a high-altitude post, showing live radar tracks.",
      video: CDN + "hf_20261214_201251_5012e45c-e459-4937-b741-96839f64b939.mp4",
      poster: CDN + "hf_20261214_200733_f990e50b-fe80-4b44-86e8-5aa625448a83.png",
      telemetry: [{ label: "Tracks", from: 3, to: 7 }, { label: "Range", value: "120 km" }, { label: "Status", value: "Watching" }]
    },
    {
      id: "sub", title: "Submarine ops", spec: "Sonar in salt fog and humidity",
      desc: "Mounted in a submarine control room, running sonar in damp, salty air.",
      video: CDN + "hf_20261214_201249_da9a094a-76b5-4a75-a616-5c5614dc53eb.mp4",
      poster: CDN + "hf_20261214_200659_f13a136f-91a8-49c7-bb1b-6609ef0949c8.png",
      telemetry: [{ label: "Depth", from: 160, to: 185, unit: " m" }, { label: "Humidity", value: "98%" }, { label: "Sonar", value: "Active" }]
    }
  ];
})();
