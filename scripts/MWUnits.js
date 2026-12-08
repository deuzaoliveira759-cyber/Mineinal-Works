const basicLaser = (dmg, len, col) => {
    return extend(Weapon, "mineinal-weapon", {
        reload: 25,
        x: 3,
        y: 2,
        shootSound: Sounds.lasershoot,
        bullet: extend(LaserBoltBulletType, {
            speed: 5.5,
            damage: dmg,
            lifetime: len,
            frontColor: Color.white,
            backColor: Color.valueOf(col)
        })
    });
};

const basicArtillery = (dmg, rad, col) => {
    return extend(Weapon, "mineinal-artillery", {
        reload: 45,
        x: 4,
        y: 0,
        shootSound: Sounds.artillery,
        bullet: extend(ArtilleryBulletType, {
            speed: 3.5,
            damage: dmg,
            splashDamage: dmg * 0.8,
            splashDamageRadius: rad,
            lifetime: 70,
            frontColor: Color.white,
            backColor: Color.valueOf(col)
        })
    });
};

const MWUnits = {
    // --- SNAKE LINE (Tiers 1 to 5) ---
    // 1. Tier 1 Snake
    viperling: SnakeUnitType("viperling", {
        localizedName: "Viperling [T1]",
        description: "Fast, segmented scout serpent armed with kinetic spitters.",
        health: 180,
        speed: 1.4,
        hitSize: 8,
        segments: 5,
        weapons: Seq.with(basicLaser(14, 30, "e0a96d"))
    }),
    // 2. Tier 2 Snake
    cobralisk: SnakeUnitType("cobralisk", {
        localizedName: "Cobralisk [T2]",
        description: "Armored tactical serpent capable of flanking defenses.",
        health: 480,
        armor: 3,
        speed: 1.25,
        hitSize: 11,
        segments: 7,
        weapons: Seq.with(basicLaser(28, 38, "f5d142"))
    }),
    // 3. Tier 3 Snake
    pythonex: SnakeUnitType("pythonex", {
        localizedName: "Pythonex [T3]",
        description: "Heavy constrictor unit firing high-energy aether bolts.",
        health: 1250,
        armor: 6,
        speed: 1.05,
        hitSize: 15,
        segments: 9,
        weapons: Seq.with(basicLaser(55, 45, "5ce6d8"), basicArtillery(40, 24, "5ce6d8"))
    }),
    // 4. Tier 4 Snake
    ouroboros: SnakeUnitType("ouroboros", {
        localizedName: "Ouroboros [T4]",
        description: "Massive void-plated leviathan serpent with devastating barrage weapons.",
        health: 4800,
        armor: 11,
        speed: 0.85,
        hitSize: 22,
        segments: 12,
        weapons: Seq.with(basicArtillery(110, 36, "523a78"), basicLaser(95, 55, "c842f5"))
    }),
    // 5. Tier 5 Snake
    jormungandr: SnakeUnitType("jormungandr", {
        localizedName: "Jormungandr [T5]",
        description: "Apex singularity serpent that obliterates fortified sectors.",
        health: 16500,
        armor: 18,
        speed: 0.7,
        hitSize: 30,
        segments: 16,
        weapons: Seq.with(basicArtillery(260, 56, "c842f5"), basicLaser(210, 65, "ff6a33"))
    }),

    // --- PET LINE (Tiers 1 to 5) ---
    // 6. Tier 1 Pet
    sparkPup: PetUnitType("spark-pup", {
        localizedName: "Spark Pup [T1]",
        description: "Agile aerial companion drone that patches nearby allies.",
        flying: true,
        health: 140,
        speed: 2.2,
        hitSize: 7,
        healAmount: 10,
        healRadius: 45,
        weapons: Seq.with(basicLaser(10, 26, "68b85c"))
    }),
    // 7. Tier 2 Pet
    aetherHound: PetUnitType("aether-hound", {
        localizedName: "Aether Hound [T2]",
        description: "Support hover-pet projecting restorative harmonic pulses.",
        flying: true,
        health: 390,
        armor: 2,
        speed: 2.0,
        hitSize: 10,
        healAmount: 25,
        healRadius: 65,
        weapons: Seq.with(basicLaser(22, 34, "4ef2e2"))
    }),
    // 8. Tier 3 Pet
    chronoLynx: PetUnitType("chrono-lynx", {
        localizedName: "Chrono Lynx [T3]",
        description: "Mid-tier guardian companion with rapid repair fields.",
        flying: true,
        health: 980,
        armor: 5,
        speed: 1.8,
        hitSize: 14,
        healAmount: 60,
        healRadius: 85,
        weapons: Seq.with(basicLaser(45, 42, "d49b42"))
    }),
    // 9. Tier 4 Pet
    voidFenrir: PetUnitType("void-fenrir", {
        localizedName: "Void Fenrir [T4]",
        description: "Heavy armored guardian beast shielding assault squads.",
        flying: true,
        health: 3600,
        armor: 10,
        speed: 1.5,
        hitSize: 20,
        healAmount: 150,
        healRadius: 110,
        weapons: Seq.with(basicArtillery(85, 32, "523a78"), basicLaser(75, 50, "6de0d2"))
    }),
    // 10. Tier 5 Pet
    celestialChimera: PetUnitType("celestial-chimera", {
        localizedName: "Celestial Chimera [T5]",
        description: "Apex singularity guardian capable of sustaining entire armies.",
        flying: true,
        health: 12000,
        armor: 15,
        speed: 1.3,
        hitSize: 28,
        healAmount: 400,
        healRadius: 150,
        weapons: Seq.with(basicArtillery(200, 48, "c842f5"), basicLaser(180, 60, "4ef2e2"))
    })
};

module.exports = MWUnits;
global.MWUnits = MWUnits;
