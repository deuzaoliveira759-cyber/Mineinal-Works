// Custom Mindustry Content Type for Elemental/Energetic Powers
const PowerContent = (name, def) => {
    const obj = extend(UnlockableContent, name, Object.assign({
        tier: 1,
        powerColor: Color.valueOf("ffaa00"),
        efficiencyMultiplier: 1.0,
        damageMultiplier: 1.0,
        getContentType(){
            return ContentType.typeid_UNUSED;
        },
        displayDescription(){
            return true;
        },
        setStats(){
            this.super$setStats();
            this.stats.add(Stat.tier, this.tier);
            this.stats.addPercent(Stat.productionTime, this.efficiencyMultiplier);
        }
    }, def));
    return obj;
};

const MWPowers = {
    kineticPower: PowerContent("kinetic-power", {
        localizedName: "Kinetic Power",
        description: "Raw mechanical and vibrational energy extracted from dense minerals.",
        tier: 1,
        powerColor: Color.valueOf("e0a96d"),
        efficiencyMultiplier: 1.15,
        damageMultiplier: 1.1
    }),

    aetherPower: PowerContent("aether-power", {
        localizedName: "Aether Power",
        description: "Refined harmonic resonance capable of powering advanced industrial lattices.",
        tier: 2,
        powerColor: Color.valueOf("6de0d2"),
        efficiencyMultiplier: 1.45,
        damageMultiplier: 1.35
    }),

    singularityPower: PowerContent("singularity-power", {
        localizedName: "Singularity Power",
        description: "Hyper-compressed gravitational energy harvested from sub-atomic collapse.",
        tier: 3,
        powerColor: Color.valueOf("b86de0"),
        efficiencyMultiplier: 2.0,
        damageMultiplier: 1.85
    })
};

module.exports = {
    PowerContent: PowerContent,
    MWPowers: MWPowers
};
global.MWPowers = MWPowers;
