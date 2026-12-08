const createLiquid = (name, color, def) => {
    return extend(Liquid, name, Object.assign({
        color: Color.valueOf(color)
    }, def));
};

const MWLiquids = {
    // 1
    mineinalSlurry: createLiquid("mineinal-slurry", "6b7a87", {
        localizedName: "Mineinal Slurry",
        description: "Heavy suspension of crushed Mineinite ore.",
        viscosity: 0.75,
        temperature: 0.5,
        heatCapacity: 0.3
    }),
    // 2
    liquidAether: createLiquid("liquid-aether", "4ef2e2", {
        localizedName: "Liquid Aether",
        description: "Super-chilled harmonic fluid ideal for cooling and power conduction.",
        viscosity: 0.35,
        temperature: 0.2,
        heatCapacity: 1.1,
        effect: StatusEffects.freezing
    }),
    // 3
    volatileFlux: createLiquid("volatile-flux", "ff6a33", {
        localizedName: "Volatile Flux",
        description: "Reactive industrial solvent used in high-tier smelting and synthesis.",
        viscosity: 0.5,
        temperature: 0.8,
        flammability: 1.3,
        explosiveness: 0.9,
        effect: StatusEffects.melting
    }),
    // 4
    bioGel: createLiquid("bio-gel", "59d96b", {
        localizedName: "Bio-Gel",
        description: "Nutrient-rich regenerative fluid used to grow Pet and Snake units.",
        viscosity: 0.65,
        temperature: 0.45,
        heatCapacity: 0.7,
        effect: StatusEffects.overclock
    })
};

module.exports = MWLiquids;
global.MWLiquids = MWLiquids;
