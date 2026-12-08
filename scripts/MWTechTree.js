const node = (parent, content, requirements, objectives) => {
    const parentNode = TechTree.all.find(n => n.content == parent);
    const newNode = new TechTree.TechNode(parentNode, content, requirements || content.researchRequirements());
    if(objectives){
        newNode.objectives.addAll(objectives);
    }
    return newNode;
};

Events.on(ContentInitEvent, () => {
    // =========================================================
    // 1. ITEMS & LIQUIDS (Branched from Vanilla Serpulo Nodes)
    // =========================================================
    node(Items.copper, MWItems.rawMineinite, ItemStack.with(Items.copper, 100));
    node(MWItems.rawMineinite, MWItems.refinedMineinite, ItemStack.with(MWItems.rawMineinite, 150));
    node(MWItems.refinedMineinite, MWItems.ferroCarbon, ItemStack.with(MWItems.refinedMineinite, 250, Items.coal, 200));
    node(MWItems.refinedMineinite, MWItems.voltCrystal, ItemStack.with(MWItems.refinedMineinite, 200, Items.silicon, 150));
    node(MWItems.voltCrystal, MWItems.aetherShard, ItemStack.with(MWItems.voltCrystal, 300));
    node(MWItems.ferroCarbon, MWItems.chronosDust, ItemStack.with(MWItems.ferroCarbon, 200));
    node(MWItems.aetherShard, MWItems.voidAlloy, ItemStack.with(MWItems.aetherShard, 400, MWItems.ferroCarbon, 500));
    node(Items.sporePod, MWItems.bioPolymer, ItemStack.with(Items.sporePod, 150));
    node(MWItems.voidAlloy, MWItems.singularityCore, ItemStack.with(MWItems.voidAlloy, 800, MWItems.aetherShard, 600));

    // Liquids (Vanilla Parent -> Mod Liquid -> Mod Liquid)
    node(Liquids.water, MWLiquids.mineinalSlurry, ItemStack.with(MWItems.rawMineinite, 100));
    node(Liquids.cryofluid, MWLiquids.liquidAether, ItemStack.with(MWItems.voltCrystal, 200));
    node(MWLiquids.mineinalSlurry, MWLiquids.volatileFlux, ItemStack.with(MWItems.ferroCarbon, 250));
    node(Liquids.water, MWLiquids.bioGel, ItemStack.with(MWItems.bioPolymer, 150));

    // =========================================================
    // 2. CUSTOM POWERS (Vanilla Core -> Mod Power Progression)
    // =========================================================
    node(Blocks.coreShard, MWPowers.kineticPower, ItemStack.with(MWItems.refinedMineinite, 300));
    node(MWPowers.kineticPower, MWPowers.aetherPower, ItemStack.with(MWItems.aetherShard, 400));
    node(MWPowers.aetherPower, MWPowers.singularityPower, ItemStack.with(MWItems.singularityCore, 150));

    // =========================================================
    // 3. BLOCKS (Vanilla Parents -> Mod Block Chains)
    // =========================================================
    // Extractors (Parent: Vanilla Mechanical Drill)
    node(Blocks.mechanicalDrill, MWBlocks.kineticDrill);
    node(MWBlocks.kineticDrill, MWBlocks.resonanceBore);
    node(MWBlocks.resonanceBore, MWBlocks.aetherQuarry);
    node(MWBlocks.aetherQuarry, MWBlocks.singularityExcavator);

    // Crafters & Mixers (Parent: Vanilla Kiln / Cryofluid Mixer)
    node(Blocks.kiln, MWBlocks.mineiniteSmelter);
    node(MWBlocks.mineiniteSmelter, MWBlocks.ferroFoundry);
    node(MWBlocks.mineiniteSmelter, MWBlocks.voltCrystallizer);
    node(MWBlocks.voltCrystallizer, MWBlocks.aetherCondenser);
    node(MWBlocks.aetherCondenser, MWBlocks.voidForge);
    node(MWBlocks.voidForge, MWBlocks.singularityCompressor);

    node(Blocks.cryofluidMixer, MWBlocks.slurryMixer);
    node(MWBlocks.slurryMixer, MWBlocks.aetherDistiller);
    node(MWBlocks.slurryMixer, MWBlocks.fluxSynthesizer);
    node(MWBlocks.slurryMixer, MWBlocks.bioVat);

    // Power Nodes & Generators (Parent: Vanilla Power Node & Combustion Generator)
    node(Blocks.powerNode, MWBlocks.kineticBeamNode);
    node(MWBlocks.kineticBeamNode, MWBlocks.aetherBeamTower);
    node(MWBlocks.aetherBeamTower, MWBlocks.singularityRelay);

    node(Blocks.combustionGenerator, MWBlocks.kineticDynamo);
    node(MWBlocks.kineticDynamo, MWBlocks.fluxTurbine);
    node(MWBlocks.fluxTurbine, MWBlocks.aetherReactor);
    node(MWBlocks.aetherReactor, MWBlocks.singularityCell);

    // Logistics (Parent: Vanilla Conveyor, Conduit, Vault)
    node(Blocks.conveyor, MWBlocks.mineinalConveyor);
    node(MWBlocks.mineinalConveyor, MWBlocks.voidConveyor);
    node(MWBlocks.mineinalConveyor, MWBlocks.mineinalRouter);
    node(MWBlocks.mineinalRouter, MWBlocks.mineinalJunction);
    node(MWBlocks.mineinalJunction, MWBlocks.mineinalBridge);
    node(Blocks.vault, MWBlocks.mineinalVault);
    node(Blocks.conduit, MWBlocks.mineinalConduit);
    node(MWBlocks.mineinalConduit, MWBlocks.aetherTank);

    // Turrets (Parent: Vanilla Duo & Arc)
    node(Blocks.duo, MWBlocks.sparkTurret);
    node(MWBlocks.sparkTurret, MWBlocks.ferroCannon);
    node(MWBlocks.ferroCannon, MWBlocks.voidRailgun);
    node(MWBlocks.ferroCannon, MWBlocks.bioMortar);
    node(Blocks.arc, MWBlocks.voltArc);
    node(MWBlocks.voltArc, MWBlocks.aetherBeamTurret);
    node(MWBlocks.voltArc, MWBlocks.fluxSprayer);
    node(MWBlocks.aetherBeamTurret, MWBlocks.singularityObliterator);

    // Walls & Defense (Parent: Vanilla Copper Wall & Force Projector)
    node(Blocks.copperWall, MWBlocks.mineiniteWall);
    node(MWBlocks.mineiniteWall, MWBlocks.largeMineiniteWall);
    node(MWBlocks.mineiniteWall, MWBlocks.ferroWall);
    node(MWBlocks.ferroWall, MWBlocks.largeFerroWall);
    node(MWBlocks.largeFerroWall, MWBlocks.voidWall);
    node(Blocks.forceProjector, MWBlocks.aetherShieldProjector);

    // Factories & Reconstructors (Parent: Vanilla Ground Factory & Additive Reconstructor)
    node(Blocks.groundFactory, MWBlocks.mineinalUnitFactory);
    node(Blocks.additiveReconstructor, MWBlocks.harmonicReconstructor);
    node(MWBlocks.harmonicReconstructor, MWBlocks.aetherReconstructor);
    node(MWBlocks.aetherReconstructor, MWBlocks.singularityNexus);

    // =========================================================
    // 4. UNITS TIER TREE (Mod Factory Parent -> Tier 1 -> Tier 5)
    // =========================================================
    // Snake Tier Progression
    node(MWBlocks.mineinalUnitFactory, MWUnits.viperling);
    node(MWUnits.viperling, MWUnits.cobralisk);
    node(MWUnits.cobralisk, MWUnits.pythonex);
    node(MWUnits.pythonex, MWUnits.ouroboros);
    node(MWUnits.ouroboros, MWUnits.jormungandr);

    // Pet Tier Progression
    node(MWBlocks.mineinalUnitFactory, MWUnits.sparkPup);
    node(MWUnits.sparkPup, MWUnits.aetherHound);
    node(MWUnits.aetherHound, MWUnits.chronoLynx);
    node(MWUnits.chronoLynx, MWUnits.voidFenrir);
    node(MWUnits.voidFenrir, MWUnits.celestialChimera);
});
