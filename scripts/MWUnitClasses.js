// 1. SNAKE UNIT CLASS (Multi-segmented undulating mechanical/bio serpent)
const SnakeUnitType = (name, def) => {
    return extend(UnitType, name, Object.assign({
        segments: 6,
        segmentSpacing: 6,
        waveSpeed: 0.12,
        waveAmplitude: 2.5,
        constructor(){
            return extend(MechUnit, {
                segmentHistory: null,
                update(){
                    this.super$update();
                    if(this.segmentHistory == null){
                        this.segmentHistory = [];
                        for(let i = 0; i < this.type.segments * 4; i++){
                            this.segmentHistory.push({x: this.x, y: this.y, rot: this.rotation});
                        }
                    }
                    let head = this.segmentHistory[0];
                    if(Mathf.dst(head.x, head.y, this.x, this.y) > 0.5){
                        this.segmentHistory.unshift({x: this.x, y: this.y, rot: this.rotation});
                        if(this.segmentHistory.length > this.type.segments * 6){
                            this.segmentHistory.pop();
                        }
                    }
                },
                draw(){
                    if(this.segmentHistory != null){
                        let step = Math.max(1, Math.floor(this.segmentHistory.length / this.type.segments));
                        for(let i = this.type.segments - 1; i >= 1; i--){
                            let idx = Math.min(i * step, this.segmentHistory.length - 1);
                            let pos = this.segmentHistory[idx];
                            let slither = Mathf.sin(Time.time * this.type.waveSpeed + i) * this.type.waveAmplitude;
                            let perpX = Mathf.cos(pos.rot * Mathf.degRad + Mathf.halfPi) * slither;
                            let perpY = Mathf.sin(pos.rot * Mathf.degRad + Mathf.halfPi) * slither;
                            let scale = 1.0 - (i / (this.type.segments + 2));

                            Draw.color(this.team.color);
                            Fill.circle(pos.x + perpX, pos.y + perpY, (this.hitSize * 0.45) * scale);
                            Draw.color(Color.white);
                            Fill.circle(pos.x + perpX, pos.y + perpY, (this.hitSize * 0.22) * scale);
                        }
                    }
                    Draw.reset();
                    this.super$draw();
                }
            });
        }
    }, def));
};

// 2. PET UNIT CLASS (Companion drone/crawler that orbits allies and repairs/buffs)
const PetUnitType = (name, def) => {
    return extend(UnitType, name, Object.assign({
        healAmount: 12,
        healRadius: 55,
        supportRange: 80,
        constructor(){
            return extend(UnitEntity, {
                healTimer: 0,
                update(){
                    this.super$update();
                    this.healTimer += Time.delta;
                    if(this.healTimer >= 60){
                        this.healTimer = 0;
                        Units.nearby(this.team, this.x, this.y, this.type.healRadius, other => {
                            if(other != this && other.damaged()){
                                other.heal(this.type.healAmount);
                                Fx.heal.at(other.x, other.y);
                            }
                        });
                    }
                },
                draw(){
                    this.super$draw();
                    // Orbiting companion halo
                    let ox = this.x + Mathf.cos(Time.time * 0.08) * (this.hitSize + 3);
                    let oy = this.y + Mathf.sin(Time.time * 0.08) * (this.hitSize + 3);
                    Draw.color(Pal.heal);
                    Fill.circle(ox, oy, 1.8);
                    Draw.reset();
                }
            });
        }
    }, def));
};

module.exports = {
    SnakeUnitType: SnakeUnitType,
    PetUnitType: PetUnitType
};
global.SnakeUnitType = SnakeUnitType;
global.PetUnitType = PetUnitType;
