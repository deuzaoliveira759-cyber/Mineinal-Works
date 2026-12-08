const bItem = (item, amt) => new ItemStack(item, amt);
const bLiq = (liq, amt) => new LiquidStack(liq, amt);

const MWBlocks = {
    // ==========================================
    // CATEGORY 1: POWER EXTRACTORS (4 Blocks)
    // ==========================================
    // 1
    kineticDrill: PowerExtractor("kinetic-drill", {
        localizedName: "Kinetic Drill",
        size: 2,
        tier: 3,
        drillTime: 260,
        assignedPower: MWPowers.kineticPower,
        requirements: ItemStack.with(Items.copper, 25, MWItems.rawMineinite, 15),
        category: Category.production
    }),
    // 2
    resonanceBore: PowerExtractor("resonance-bore", {
        localizedName: "Resonance Bore",
        size: 3,
        tier: 4,
        drillTime: 180,
        assignedPower: MWPowers.aetherPower,
        requirements: ItemStack.with(MWItems.refinedMineinite, 45, MWItems.voltCrystal, 25),
        category: Category.production,
        consumes: { power: 1.5 }
    }),
    // 3
    aetherQuarry: PowerExtractor("aether-quarry", {
        localizedName: "Aether Quarry",
        size: 4,
        tier: 5,
        drillTime: 110,
        assignedPower: MWPowers.aetherPower,
        requirements: ItemStack.with(MWItems.ferroCarbon, 80, MWItems.aetherShard, 40),
        category: Category.production,
        consumes: { power: 3.5, liquid: { liquid: MWLiquids.liquidAether, amount: 0.1, booster: true } }
    }),
    // 4
    singularityExcavator: PowerExtractor("singularity-excavator", {
        localizedName: "Singularity Excavator",
        size: 5,
        tier: 5,
        drillTime: 65,
        assignedPower: MWPowers.singularityPower,
        requirements: ItemStack.with(MWItems.voidAlloy, 120, MWItems.singularityCore, 15),
        category: Category.production,
        consumes: { power: 8.0 }
    }),

    // ==========================================
    // CATEGORY 2: POWER CRAFTERS (6 Blocks)
    // ==========================================
    // 5
    mineiniteSmelter: PowerCrafter("mineinite-smelter", {
        localizedName: "Mineinite Smelter",
        size: 2,
        craftTime: 60,
        assignedPower: MWPowers.kineticPower,
        outputItem: bItem(MWItems.refinedMineinite, 2),
        requirements: ItemStack.with(Items.copper, 35, Items.lead, 25),
        category: Category.crafting,
        consumes: { items: ItemStack.with(MWItems.rawMineinite, 3), power: 0.8 }
    }),
    // 6
    ferroFoundry: PowerCrafter("ferro-foundry", {
        localizedName: "Ferro-Carbon Foundry",
        size: 3,
        craftTime: 75,
        assignedPower: MWPowers.kineticPower,
        outputItem: bItem(MWItems.ferroCarbon, 2),
        requirements: ItemStack.with(MWItems.refinedMineinite, 50, Items.graphite, 30),
        category: Category.crafting,
        consumes: { items: ItemStack.with(MWItems.refinedMineinite, 2, Items.coal, 3), power: 1.6 }
    }),
    // 7
    voltCrystallizer: PowerCrafter("volt-crystallizer", {
        localizedName: "Volt Crystallizer",
        size: 2,
        craftTime: 90,
        assignedPower: MWPowers.kineticPower,
        outputItem: bItem(MWItems.voltCrystal, 1),
        requirements: ItemStack.with(MWItems.refinedMineinite, 40, Items.silicon, 30),
        category: Category.crafting,
        consumes: { items: ItemStack.with(Items.silicon, 2, Items.lead, 2), power: 2.0 }
    }),
    // 8
    aetherCondenser: PowerCrafter("aether-condenser", {
        localizedName: "Aether Condenser",
        size: 3,
        craftTime: 100,
        assignedPower: MWPowers.aetherPower,
        outputItem: bItem(MWItems.aetherShard, 1),
        requirements: ItemStack.with(MWItems.ferroCarbon, 60, MWItems.voltCrystal, 35),
        category: Category.crafting,
        consumes: { items: ItemStack.with(MWItems.voltCrystal, 2), liquid: bLiq(MWLiquids.liquidAether, 0.2), power: 3.2 }
    }),
    // 9
    voidForge: PowerCrafter("void-forge", {
        localizedName: "Void Alloy Forge",
        size: 4,
        craftTime: 120,
        assignedPower: MWPowers.aetherPower,
        outputItem: bItem(MWItems.voidAlloy, 2),
        requirements: ItemStack.with(MWItems.ferroCarbon, 90, MWItems.aetherShard, 45, Items.titanium, 60),
        category: Category.crafting,
        consumes: { items: ItemStack.with(MWItems.ferroCarbon, 3, MWItems.chronosDust, 2), liquid: bLiq(MWLiquids.volatileFlux, 0.25), power: 5.5 }
    }),
    // 10
    singularityCompressor: PowerCrafter("singularity-compressor", {
        localizedName: "Singularity Compressor",
        size: 4,
        craftTime: 240,
        assignedPower: MWPowers.singularityPower,
        outputItem: bItem(MWItems.singularityCore, 1),
        requirements: ItemStack.with(MWItems.voidAlloy, 140, MWItems.aetherShard, 80, Items.surgeAlloy, 50),
        category: Category.crafting,
        consumes: { items: ItemStack.with(MWItems.voidAlloy, 4, MWItems.aetherShard, 4), liquid: bLiq(MWLiquids.liquidAether, 0.5), power: 12.0 }
    }),

    // ==========================================
    // CATEGORY 3: MIXER CRAFTERS (4 Blocks)
    // ==========================================
    // 11
    slurryMixer: MixerCrafter("slurry-mixer", {
        localizedName: "Slurry Mixer",
        size: 2,
        craftTime: 40,
        liquidColor: Color.valueOf("6b7a87"),
        outputLiquid: bLiq(MWLiquids.mineinalSlurry, 0.3),
        requirements: ItemStack.with(MWItems.refinedMineinite, 30, Items.metaglass, 20),
        category: Category.crafting,
        consumes: { items: ItemStack.with(MWItems.rawMineinite, 1), liquid: bLiq(Liquids.water, 0.3), power: 1.0 }
    }),
    // 12
    aetherDistiller: MixerCrafter("aether-distiller", {
        localizedName: "Aether Distiller",
        size: 3,
        craftTime: 50,
        liquidColor: Color.valueOf("4ef2e2"),
        outputLiquid: bLiq(MWLiquids.liquidAether, 0.25),
        requirements: ItemStack.with(MWItems.ferroCarbon, 45, MWItems.voltCrystal, 25, Items.metaglass, 40),
        category: Category.crafting,
        consumes: { items: ItemStack.with(MWItems.voltCrystal, 1), liquid: bLiq(Liquids.cryofluid, 0.25), power: 2.5 }
    }),
    // 13
    fluxSynthesizer: MixerCrafter("flux-synthesizer", {
        localizedName: "Flux Synthesizer",
        size: 3,
        craftTime: 55,
        liquidColor: Color.valueOf("ff6a33"),
        outputLiquid: bLiq(MWLiquids.volatileFlux, 0.25),
        outputItem: bItem(MWItems.chronosDust, 1),
        requirements: ItemStack.with(MWItems.ferroCarbon, 50, Items.pyratite, 30),
        category: Category.crafting,
        consumes: { items: ItemStack.with(Items.sand, 2, Items.coal, 2), liquid: bLiq(MWLiquids.mineinalSlurry, 0.25), power: 2.2 }
    }),
    // 14
    bioVat: MixerCrafter("bio-vat", {
        localizedName: "Bio-Gel Vat",
        size: 3,
        craftTime: 60,
        liquidColor: Color.valueOf("59d96b"),
        outputLiquid: bLiq(MWLiquids.bioGel, 0.3),
        outputItem: bItem(MWItems.bioPolymer, 2),
        requirements: ItemStack.with(MWItems.refinedMineinite, 40, Items.sporePod, 25, Items.metaglass, 35),
        category: Category.crafting,
        consumes: { items: ItemStack.with(Items.sporePod, 2), liquid: bLiq(Liquids.water, 0.3), power: 1.8 }
    }),

    // ==========================================
    // CATEGORY 4: BEAM NODE POWER & GENERATORS (7 Blocks)
    // ==========================================
    // 15
    kineticBeamNode: BeamNodePower("kinetic-beam-node", {
        localizedName: "Kinetic Beam Node",
        size: 1,
        maxNodes: 8,
        laserRange: 10,
        assignedPower: MWPowers.kineticPower,
        requirements: ItemStack.with(MWItems.refinedMineinite, 8, MWItems.voltCrystal, 4),
        category: Category.power
    }),
    // 16
    aetherBeamTower: BeamNodePower("aether-beam-tower", {
        localizedName: "Aether Beam Tower",
        size: 2,
        maxNodes: 16,
        laserRange: 22,
        assignedPower: MWPowers.aetherPower,
        requirements: ItemStack.with(MWItems.ferroCarbon, 25, MWItems.aetherShard, 12),
        category: Category.power
    }),
    // 17
    singularityRelay: BeamNodePower("singularity-relay", {
        localizedName: "Singularity Relay",
        size: 3,
        maxNodes: 30,
        laserRange: 42,
        assignedPower: MWPowers.singularityPower,
        requirements: ItemStack.with(MWItems.voidAlloy, 50, MWItems.singularityCore, 4),
        category: Category.power
    }),
    // 18
    kineticDynamo: extend(ConsumeGenerator, "kinetic-dynamo", {
        localizedName: "Kinetic Dynamo",
        size: 2,
        powerProduction: 4.5,
        itemDuration: 90,
        requirements: ItemStack.with(MWItems.refinedMineinite, 35, Items.copper, 40),
        category: Category.power,
        consumes: { items: ItemStack.with(MWItems.rawMineinite, 1) }
    }),
    // 19
    fluxTurbine: extend(ConsumeGenerator, "flux-turbine", {
        localizedName: "Flux Turbine",
        size: 3,
        powerProduction: 14.0,
        requirements: ItemStack.with(MWItems.ferroCarbon, 70, MWItems.voltCrystal, 40),
        category: Category.power,
        consumes: { liquid: bLiq(MWLiquids.volatileFlux, 0.2) }
    }),
    // 20
    aetherReactor: extend(NuclearReactor, "aether-reactor", {
        localizedName: "Aether Reactor",
        size: 4,
        powerProduction: 38.0,
        itemDuration: 180,
        heating: 0.01,
        requirements: ItemStack.with(MWItems.voidAlloy, 110, MWItems.aetherShard, 60, Items.metaglass, 80),
        category: Category.power,
        consumes: { items: ItemStack.with(MWItems.aetherShard, 1), liquid: bLiq(MWLiquids.liquidAether, 0.15) }
    }),
    // 21
    singularityCell: extend(Battery, "singularity-cell", {
        localizedName: "Singularity Battery Cell",
        size: 3,
        requirements: ItemStack.with(MWItems.voidAlloy, 60, MWItems.singularityCore, 2),
        category: Category.power,
        consumes: { powerBuffered: 150000 }
    }),

    // ==========================================
    // CATEGORY 5: LOGISTICS - ITEMS & LIQUIDS (8 Blocks)
    // ==========================================
    // 22
    mineinalConveyor: extend(Conveyor, "mineinal-conveyor", {
        localizedName: "Mineinal Conveyor",
        speed: 0.08,
        displayedSpeed: 11.0,
        health: 95,
        requirements: ItemStack.with(MWItems.refinedMineinite, 1, Items.copper, 1),
        category: Category.distribution
    }),
    // 23
    voidConveyor: extend(StackConveyor, "void-conveyor", {
        localizedName: "Void Phase Conveyor",
        speed: 0.12,
        itemCapacity: 15,
        health: 220,
        requirements: ItemStack.with(MWItems.voidAlloy, 2, MWItems.aetherShard, 1),
        category: Category.distribution
    }),
    // 24
    mineinalRouter: extend(Router, "mineinal-router", {
        localizedName: "Mineinal Router",
        speed: 12,
        health: 110,
        requirements: ItemStack.with(MWItems.refinedMineinite, 4),
        category: Category.distribution
    }),
    // 25
    mineinalJunction: extend(Junction, "mineinal-junction", {
        localizedName: "Mineinal Junction",
        speed: 18,
        capacity: 12,
        health: 110,
        requirements: ItemStack.with(MWItems.refinedMineinite, 4),
        category: Category.distribution
    }),
    // 26
    mineinalBridge: extend(BufferedItemBridge, "mineinal-bridge", {
        localizedName: "Mineinal Item Bridge",
        range: 6,
        speed: 80,
        bufferCapacity: 20,
        requirements: ItemStack.with(MWItems.refinedMineinite, 10, Items.lead, 8),
        category: Category.distribution
    }),
    // 27
    mineinalVault: extend(StorageBlock, "mineinal-vault", {
        localizedName: "Mineinal Vault",
        size: 3,
        itemCapacity: 1800,
        health: 650,
        requirements: ItemStack.with(MWItems.ferroCarbon, 65, MWItems.refinedMineinite, 50),
        category: Category.effect
    }),
    // 28
    mineinalConduit: extend(Conduit, "mineinal-conduit", {
        localizedName: "Mineinal Conduit",
        liquidCapacity: 24,
        liquidPressure: 1.05,
        health: 100,
        requirements: ItemStack.with(MWItems.refinedMineinite, 2, Items.metaglass, 2),
        category: Category.liquid
    }),
    // 29
    aetherTank: extend(LiquidRouter, "aether-tank", {
        localizedName: "Aether Containment Tank",
        size: 3,
        liquidCapacity: 2400,
        health: 700,
        requirements: ItemStack.with(MWItems.ferroCarbon, 50, Items.metaglass, 60),
        category: Category.liquid
    }),

    // ==========================================
    // CATEGORY 6: TURRETS (8 Blocks)
    // ==========================================
    // 30
    sparkTurret: extend(ItemTurret, "spark-turret", {
        localizedName: "Spark Repeater",
        size: 2,
        range: 150,
        reload: 18,
        health: 420,
        requirements: ItemStack.with(MWItems.refinedMineinite, 45, Items.copper, 35),
        category: Category.turret,
        ammoTypes: ObjectMap.of(
            MWItems.rawMineinite, extend(BasicBulletType, { speed: 4.5, damage: 18, lifetime: 35 }),
            MWItems.refinedMineinite, extend(BasicBulletType, { speed: 5.5, damage: 28, lifetime: 35, reloadMultiplier: 1.2 })
        )
    }),
    // 31
    voltArc: extend(PowerTurret, "volt-arc", {
        localizedName: "Volt Arc",
        size: 2,
        range: 135,
        reload: 28,
        health: 480,
        requirements: ItemStack.with(MWItems.refinedMineinite, 50, MWItems.voltCrystal, 30),
        category: Category.turret,
        consumes: { power: 3.0 },
        shootType: extend(LightningBulletType, { damage: 32, lightningLength: 22, lightningColor: Color.valueOf("f5d142") })
    }),
    // 32
    ferroCannon: extend(ItemTurret, "ferro-cannon", {
        localizedName: "Ferro Siege Cannon",
        size: 3,
        range: 230,
        reload: 55,
        health: 1100,
        requirements: ItemStack.with(MWItems.ferroCarbon, 90, MWItems.refinedMineinite, 70),
        category: Category.turret,
        ammoTypes: ObjectMap.of(
            MWItems.ferroCarbon, extend(ArtilleryBulletType, { speed: 4.0, damage: 75, splashDamage: 65, splashDamageRadius: 28, lifetime: 60 }),
            MWItems.chronosDust, extend(ArtilleryBulletType, { speed: 4.5, damage: 95, splashDamage: 85, splashDamageRadius: 36, lifetime: 60, status: StatusEffects.burning })
        )
    }),
    // 33
    aetherBeamTurret: extend(PowerTurret, "aether-beam-turret", {
        localizedName: "Aether Prism",
        size: 3,
        range: 210,
        reload: 40,
        health: 1250,
        requirements: ItemStack.with(MWItems.ferroCarbon, 85, MWItems.aetherShard, 50),
        category: Category.turret,
        consumes: { power: 6.5 },
        shootType: extend(LaserBulletType, { damage: 140, length: 210, width: 16, colors: [Color.valueOf("4ef2e2"), Color.valueOf("6de0d2"), Color.white] })
    }),
    // 34
    fluxSprayer: extend(LiquidTurret, "flux-sprayer", {
        localizedName: "Flux Incinerator",
        size: 3,
        range: 140,
        reload: 6,
        health: 1050,
        requirements: ItemStack.with(MWItems.ferroCarbon, 75, Items.metaglass, 55),
        category: Category.turret,
        ammoTypes: ObjectMap.of(
            MWLiquids.volatileFlux, extend(LiquidBulletType, { liquid: MWLiquids.volatileFlux, damage: 16, speed: 4.2, lifetime: 34 }),
            MWLiquids.liquidAether, extend(LiquidBulletType, { liquid: MWLiquids.liquidAether, damage: 12, speed: 4.5, lifetime: 34, status: StatusEffects.freezing })
        )
    }),
    // 35
    voidRailgun: extend(ItemTurret, "void-railgun", {
        localizedName: "Void Railgun",
        size: 4,
        range: 340,
        reload: 95,
        health: 2400,
        requirements: ItemStack.with(MWItems.voidAlloy, 150, MWItems.aetherShard, 90, MWItems.voltCrystal, 80),
        category: Category.turret,
        consumes: { power: 10.0 },
        ammoTypes: ObjectMap.of(
            MWItems.voidAlloy, extend(PointBulletType, { damage: 420, splashDamage: 120, splashDamageRadius: 24, speed: 340, hitEffect: Fx.instHit })
        )
    }),
    // 36
    bioMortar: extend(ItemTurret, "bio-mortar", {
        localizedName: "Bio-Spore Mortar",
        size: 3,
        range: 260,
        reload: 65,
        health: 980,
        requirements: ItemStack.with(MWItems.bioPolymer, 80, MWItems.ferroCarbon, 60),
        category: Category.turret,
        ammoTypes: ObjectMap.of(
            MWItems.bioPolymer, extend(ArtilleryBulletType, { speed: 3.8, damage: 60, splashDamage: 70, splashDamageRadius: 34, lifetime: 70, status: StatusEffects.corroded })
        )
    }),
    // 37
    singularityObliterator: extend(PowerTurret, "singularity-obliterator", {
        localizedName: "Singularity Obliterator",
        size: 5,
        range: 380,
        reload: 140,
        health: 4200,
        requirements: ItemStack.with(MWItems.voidAlloy, 260, MWItems.singularityCore, 25, MWItems.aetherShard, 150),
        category: Category.turret,
        consumes: { power: 22.0 },
        shootType: extend(EmpBulletType, {
            damage: 850,
            splashDamage: 500,
            splashDamageRadius: 75,
            radius: 75,
            speed: 6.0,
            lifetime: 65,
            frontColor: Color.white,
            backColor: Color.valueOf("c842f5")
        })
    }),

    // ==========================================
    // CATEGORY 7: WALLS & DEFENSE (6 Blocks)
    // ==========================================
    // 38
    mineiniteWall: extend(Wall, "mineinite-wall", {
        localizedName: "Mineinite Wall",
        size: 1,
        health: 520,
        requirements: ItemStack.with(MWItems.refinedMineinite, 6),
        category: Category.defense
    }),
    // 39
    largeMineiniteWall: extend(Wall, "large-mineinite-wall", {
        localizedName: "Large Mineinite Wall",
        size: 2,
        health: 2080,
        requirements: ItemStack.with(MWItems.refinedMineinite, 24),
        category: Category.defense
    }),
    // 40
    ferroWall: extend(Wall, "ferro-wall", {
        localizedName: "Ferro-Carbon Wall",
        size: 1,
        health: 860,
        armor: 4,
        requirements: ItemStack.with(MWItems.ferroCarbon, 6),
        category: Category.defense
    }),
    // 41
    largeFerroWall: extend(Wall, "large-ferro-wall", {
        localizedName: "Large Ferro-Carbon Wall",
        size: 2,
        health: 3440,
        armor: 4,
        requirements: ItemStack.with(MWItems.ferroCarbon, 24),
        category: Category.defense
    }),
    // 42
    voidWall: extend(Wall, "void-wall", {
        localizedName: "Void Alloy Wall",
        size: 2,
        health: 5600,
        armor: 10,
        absorbLasers: true,
        requirements: ItemStack.with(MWItems.voidAlloy, 24),
        category: Category.defense
    }),
    // 43
    aetherShieldProjector: extend(ForceProjector, "aether-shield-projector", {
        localizedName: "Aether Shield Projector",
        size: 3,
        radius: 130,
        shieldHealth: 1800,
        cooldownNormal: 2.5,
        requirements: ItemStack.with(MWItems.ferroCarbon, 80, MWItems.aetherShard, 45),
        category: Category.effect,
        consumes: { power: 4.5, liquid: { liquid: MWLiquids.liquidAether, amount: 0.1, booster: true } }
    }),

    // ==========================================
    // CATEGORY 8: UNIT FACTORIES & RECONSTRUCTORS (4 Blocks)
    // ==========================================
    // 44
    mineinalUnitFactory: extend(UnitFactory, "mineinal-unit-factory", {
        localizedName: "Mineinal Bio-Mech Factory",
        size: 3,
        requirements: ItemStack.with(MWItems.refinedMineinite, 80, MWItems.bioPolymer, 45, Items.silicon, 60),
        category: Category.units,
        consumes: { power: 2.0, liquid: bLiq(MWLiquids.bioGel, 0.15) },
        plans: Seq.with(
            new UnitFactory.UnitPlan(MWUnits.viperling, 60 * 18, ItemStack.with(MWItems.refinedMineinite, 20, MWItems.bioPolymer, 15)),
            new UnitFactory.UnitPlan(MWUnits.sparkPup, 60 * 16, ItemStack.with(MWItems.voltCrystal, 15, MWItems.bioPolymer, 15))
        )
    }),
    // 45
    harmonicReconstructor: extend(Reconstructor, "harmonic-reconstructor", {
        localizedName: "Harmonic Reconstructor [T2]",
        size: 3,
        constructTime: 60 * 22,
        requirements: ItemStack.with(MWItems.ferroCarbon, 120, MWItems.voltCrystal, 75),
        category: Category.units,
        consumes: { power: 4.0, items: ItemStack.with(MWItems.ferroCarbon, 35, MWItems.voltCrystal, 20), liquid: bLiq(MWLiquids.bioGel, 0.2) },
        upgrades: Seq.with(
            [MWUnits.viperling, MWUnits.cobralisk],
            [MWUnits.sparkPup, MWUnits.aetherHound]
        )
    }),
    // 46
    aetherReconstructor: extend(Reconstructor, "aether-reconstructor", {
        localizedName: "Aether Reconstructor [T3]",
        size: 5,
        constructTime: 60 * 40,
        requirements: ItemStack.with(MWItems.ferroCarbon, 260, MWItems.aetherShard, 140, MWItems.bioPolymer, 120),
        category: Category.units,
        consumes: { power: 8.5, items: ItemStack.with(MWItems.aetherShard, 60, MWItems.bioPolymer, 50), liquid: bLiq(MWLiquids.liquidAether, 0.35) },
        upgrades: Seq.with(
            [MWUnits.cobralisk, MWUnits.pythonex],
            [MWUnits.aetherHound, MWUnits.chronoLynx]
        )
    }),
    // 47
    singularityNexus: extend(Reconstructor, "singularity-nexus", {
        localizedName: "Singularity Evolution Nexus [T4-T5]",
        size: 7,
        constructTime: 60 * 75,
        requirements: ItemStack.with(MWItems.voidAlloy, 550, MWItems.singularityCore, 45, MWItems.aetherShard, 300),
        category: Category.units,
        consumes: { power: 20.0, items: ItemStack.with(MWItems.voidAlloy, 180, MWItems.singularityCore, 12), liquid: bLiq(MWLiquids.bioGel, 0.6) },
        upgrades: Seq.with(
            [MWUnits.pythonex, MWUnits.ouroboros],
            [MWUnits.ouroboros, MWUnits.jormungandr],
            [MWUnits.chronoLynx, MWUnits.voidFenrir],
            [MWUnits.voidFenrir, MWUnits.celestialChimera]
        )
    })
};

module.exports = MWBlocks;
global.MWBlocks = MWBlocks;
