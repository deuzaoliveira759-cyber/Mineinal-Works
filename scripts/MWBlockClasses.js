// 1. PowerExtractor: Extracts resources and scales output using assigned MWPower type
const PowerExtractor = (name, def) => {
    return extend(Drill, name, Object.assign({
        assignedPower: MWPowers.kineticPower,
        setStats(){
            this.super$setStats();
            if(this.assignedPower){
                this.stats.add(Stat.powerCapacity, this.assignedPower.localizedName);
            }
        },
        buildType: () => extend(Drill.DrillBuild, {
            efficiencyScale(){
                let base = this.super$efficiencyScale();
                let mult = this.block.assignedPower ? this.block.assignedPower.efficiencyMultiplier : 1.0;
                return base * mult;
            },
            draw(){
                this.super$draw();
                if(this.block.assignedPower && this.efficiency > 0){
                    Draw.color(this.block.assignedPower.powerColor, 0.35 * this.efficiency);
                    Fill.circle(this.x, this.y, this.block.size * 2.2);
                    Draw.reset();
                }
            }
        })
    }, def));
};

// 2. PowerCrafter: GenericCrafter enhanced by a specific MWPower resonance
const PowerCrafter = (name, def) => {
    return extend(GenericCrafter, name, Object.assign({
        assignedPower: MWPowers.aetherPower,
        setStats(){
            this.super$setStats();
            if(this.assignedPower){
                this.stats.add(Stat.powerUse, this.assignedPower.localizedName);
            }
        },
        buildType: () => extend(GenericCrafter.GenericCrafterBuild, {
            getProgressIncrease(baseTime){
                let mult = this.block.assignedPower ? this.block.assignedPower.efficiencyMultiplier : 1.0;
                return this.super$getProgressIncrease(baseTime) * mult;
            },
            draw(){
                this.super$draw();
                if(this.block.assignedPower && this.efficiency > 0){
                    Draw.color(this.block.assignedPower.powerColor, 0.45);
                    Lines.stroke(1.2);
                    Lines.poly(this.x, this.y, 6, this.block.size * 3.2, Time.time * 1.5);
                    Draw.reset();
                }
            }
        })
    }, def));
};

// 3. BeamNodePower: Long-range directional/radial power node with custom energy beams
const BeamNodePower = (name, def) => {
    return extend(PowerNode, name, Object.assign({
        assignedPower: MWPowers.kineticPower,
        beamWidth: 1.8,
        buildType: () => extend(PowerNode.PowerNodeBuild, {
            draw(){
                this.super$draw();
                if(this.block.assignedPower){
                    Draw.color(this.block.assignedPower.powerColor);
                    Fill.square(this.x, this.y, this.block.size * 1.4, 45);
                    Draw.reset();
                }
            }
        })
    }, def));
};

// 4. MixerCrafter: Multi-input fluid & solid mixer with rotating agitator visuals
const MixerCrafter = (name, def) => {
    return extend(GenericCrafter, name, Object.assign({
        spinSpeed: 3.5,
        liquidColor: Color.valueOf("4ef2e2"),
        buildType: () => extend(GenericCrafter.GenericCrafterBuild, {
            draw(){
                this.super$draw();
                if(this.efficiency > 0){
                    Draw.color(this.block.liquidColor, 0.6);
                    Lines.stroke(1.5);
                    let angle = Time.time * this.block.spinSpeed;
                    for(let i = 0; i < 4; i++){
                        let a = angle + i * 90;
                        let dx = Mathf.cosDeg(a) * (this.block.size * 2.6);
                        let dy = Mathf.sinDeg(a) * (this.block.size * 2.6);
                        Lines.line(this.x, this.y, this.x + dx, this.y + dy);
                    }
                    Draw.reset();
                }
            }
        })
    }, def));
};

module.exports = {
    PowerExtractor: PowerExtractor,
    PowerCrafter: PowerCrafter,
    BeamNodePower: BeamNodePower,
    MixerCrafter: MixerCrafter
};
global.PowerExtractor = PowerExtractor;
global.PowerCrafter = PowerCrafter;
global.BeamNodePower = BeamNodePower;
global.MixerCrafter = MixerCrafter;
