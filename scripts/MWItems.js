const createItem = (name, color, def) => {
    return extend(Item, name, Object.assign({
        color: Color.valueOf(color)
    }, def));
};

const MWItems = {
    // 1
    rawMineinite: createItem("raw-mineinite", "7c8b99", {
        localizedName: "Raw Mineinite",
        description: "Unrefined metallic ore rich in kinetic resonance.",
        hardness: 2,
        cost: 0.8
    }),
    // 2
    refinedMineinite: createItem("refined-mineinite", "a3b8cc", {
        localizedName: "Refined Mineinite",
        description: "Smelted structural alloy used in basic Mineinal machinery.",
        cost: 1.2
    }),
    // 3
    ferroCarbon: createItem("ferro-carbon", "4a4e54", {
        localizedName: "Ferro-Carbon",
        description: "High-tensile composite forged from coal and mineinite.",
        flammability: 0.2,
        cost: 1.4
    }),
    // 4
    voltCrystal: createItem("volt-crystal", "f5d142", {
        localizedName: "Volt Crystal",
        description: "Piezoelectric crystal that stores and discharges electrical surges.",
        charge: 0.85,
        cost: 1.6
    }),
    // 5
    aetherShard: createItem("aether-shard", "5ce6d8", {
        localizedName: "Aether Shard",
        description: "Crystallized harmonic matter radiating Aether Power.",
        radioactivity: 0.3,
        charge: 0.5,
        cost: 2.0
    }),
    // 6
    chronosDust: createItem("chronos-dust", "d49b42", {
        localizedName: "Chronos Dust",
        description: "Fine catalytic powder that accelerates chemical and thermal reactions.",
        explosiveness: 0.3,
        cost: 1.8
    }),
    // 7
    voidAlloy: createItem("void-alloy", "523a78", {
        localizedName: "Void Alloy",
        description: "Ultra-dense phase-shifted metal resistant to extreme heat and impact.",
        cost: 2.5
    }),
    // 8
    bioPolymer: createItem("bio-polymer", "68b85c", {
        localizedName: "Bio-Polymer",
        description: "Flexible synthetic tissue used in biomechanical unit fabrication.",
        flammability: 0.4,
        cost: 1.5
    }),
    // 9
    singularityCore: createItem("singularity-core", "c842f5", {
        localizedName: "Singularity Core",
        description: "Stabilized micro-blackhole containment cell.",
        explosiveness: 1.5,
        radioactivity: 1.4,
        charge: 1.5,
        cost: 4.0
    })
};

module.exports = MWItems;
global.MWItems = MWItems;
