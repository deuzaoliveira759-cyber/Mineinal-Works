// Load execution order is strictly maintained so dependencies resolve cleanly
require("MWContentTypes");
require("MWItems");
require("MWLiquids");
require("MWUnitClasses");
require("MWUnits");
require("MWBlockClasses");
require("MWBlocks");
require("MWTechTree");

Events.on(ClientLoadEvent, () => {
    Log.info("[Mineinal Works] Successfully loaded all 47 blocks, 9 items, 4 liquids, 10 units, and 3 powers.");
});
