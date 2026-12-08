(() => {
  const groups = {
    field: {
      name: "Real-world trials",
      description: "Three ground robots search outdoor, indoor, and mixed sites using onboard sensing and wireless mesh communication.",
      conditions: "20 m communication range · Fixed or changing teams by scenario",
    },
    outdoor: {
      name: "Outdoor simulations",
      description: "Campus, factory, and forest scenarios in Unreal Engine with AirSim. The dynamic factory trial shows how search continues as robots join and leave.",
      conditions: "20 m communication range · 500 m team travel budget for fixed teams",
    },
    indoor: {
      name: "Indoor simulations",
      description: "Habitat replays from Matterport3D show how regional beliefs and robot routes change as the team searches for multiple instances.",
      conditions: "3 robots · 10 m communication range · 300 m team travel budget",
    },
    compare: {
      name: "Baseline comparisons",
      description: "CoSeek, ApexNav, MCoCoNav, and M-TARE search under matched conditions. The curves plot cumulative discoveries against total team travel.",
      conditions: "3 robots per method · 20 m links · 500 m team travel budget",
    },
  };
  const field = (id, title, detail, meta, featured = false) => ({
    id, group: "field", title, detail, meta, featured,
  });
  const outdoor = (id, title, scene, size, target, note) => ({
    id, group: "outdoor", title, scene, size, target, note,
  });
  const indoorAreas = {
    "2n8kARJN3HM": "223.3",
    "JeFG25nYj2p": "166.2",
    "TbHJrupSAjP": "90.0",
    "V2XKFyX4ASd": "62.8",
  };
  const indoor = (id, scene, target) => ({
    id, group: "indoor", title: target + " · " + scene,
    scene: "MP3D indoor scene · " + scene, size: indoorAreas[scene] + " m²", target,
  });
  const comparison = (id, title, detail) => ({ id, group: "compare", title, detail });

  const videos = [
    field("field-black-car", "Black cars in an open site",
      "After Robot 1 follows a higher-belief road region, Robots 0 and 1 exchange regional evidence when in range. They then split up and continue searching from their local maps.",
      "Open outdoor site · 178 × 182 m · Fixed team", true),
    field("field-extinguisher", "Fire extinguishers in a teaching building",
      "The robots search separate corridors. The red boxes link the extinguisher detected by Robot 0 across two camera views and the map.",
      "Teaching building interior · 83 × 71 m · Fixed team"),
    field("field-chair", "Chairs across indoor and outdoor areas",
      "The robots take different routes through the connected site. Two camera views confirm the same chair, and a star records its position on the map.",
      "Mixed site · 75 × 99 m · Fixed team"),
    field("field-bench", "Bench search with a changing team",
      "Two robots start the residential search. Robot 2 joins and explores a different area. After Robot 0 stops, the other two continue and find more benches.",
      "Residential community · 93 × 90 m · Dynamic team", true),

    outdoor("out-campus-bin", "Campus trash bin search", "Campus", "85 × 125 m", "Trash bin"),
    outdoor("out-forest-bench", "Forest bench search", "Forest", "75 × 118 m", "Bench"),
    outdoor("out-campus-person-1", "Campus person search", "Campus", "85 × 125 m", "Person"),
    outdoor("out-campus-car-1", "Campus car search", "Campus", "85 × 125 m", "Car"),
    outdoor("out-factory-dynamic", "Factory chair search", "Industrial factory", "Approx. 85 × 51 m", "Chair",
      "Dynamic team. Two robots start, a third joins, and one robot stops. The other two continue searching."),
    outdoor("out-factory-truck", "Factory truck search", "Industrial factory", "Approx. 85 × 51 m", "Truck"),

    indoor("in-table-2n", "2n8kARJN3HM", "Table"),
    indoor("in-bed-jef", "JeFG25nYj2p", "Bed"),
    indoor("in-sofa-tbh", "TbHJrupSAjP", "Sofa"),
    indoor("in-cabinet-v2", "V2XKFyX4ASd", "Cabinet"),
    indoor("in-chair-2n", "2n8kARJN3HM", "Chair"),
    indoor("in-sofa-jef", "JeFG25nYj2p", "Sofa"),
    indoor("in-chair-tbh", "TbHJrupSAjP", "Chair"),
    indoor("in-table-tbh", "TbHJrupSAjP", "Table"),
    indoor("in-table-v2", "V2XKFyX4ASd", "Table"),

    comparison("compare-campus", "Campus bench comparison",
      "Four methods search for benches around campus roads, parking areas, and open spaces. Compare their cumulative discoveries in the upper-left chart."),
    comparison("compare-factory", "Factory chair comparison",
      "The four methods search for chairs across buildings and outdoor industrial areas within the same team travel budget."),
    comparison("compare-forest", "Forest car comparison",
      "The replays show how each method searches in a forest where vegetation obstructs the robots’ view."),
  ];
  window.COSEEK_CATALOG = { groups, videos };
})();
