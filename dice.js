function dice(diceNumber, diceSides) {
    const rolledDices = [];
    for (let i = 0; i < diceNumber; i++) {
        const roll = Math.floor(Math.random() * diceSides) + 1;
        rolledDices.push(roll);
        
    
    
    }
    return rolledDices;

}

function skillRoll(attribute, bonus) {
    if (attribute === 0){
        const roll = Math.min(...dice(2,20)) + bonus;
        return roll;

    }
    else {
        const roll = Math.max(...dice(attribute, 20)) + bonus;
        return roll;
    }

}



function damageRoll(damageDice, diceSides, damageBonus) {
    const rolls = dice(damageDice, diceSides);
    let totalDamage = 0;
    for (const number of rolls) {
        totalDamage = totalDamage + number;
    }
    totalDamage = totalDamage + damageBonus;
    return totalDamage;
}

function parseDamage(damageString) {
    /// imagine receber uma string como "2d6+3"
    let bonusSignal = '';
    if (damageString.includes('+')) {
        bonusSignal = '+';
    }
    else if (damageString.includes('-')) {
        bonusSignal = '-';
    }
    else {
        bonusSignal = '';
    }
    const damageDice = parseInt(damageString.split('d')[0]);
    let damageSides;
    let damageBonus;
    if (bonusSignal === '') {
        damageSides = parseInt(damageString.split('d')[1]);
        damageBonus = 0;
    }
    else {
        damageSides = parseInt(damageString.split('d')[1].split(bonusSignal)[0]);
        damageBonus = parseInt(damageString.split(bonusSignal)[1]);
        if (bonusSignal === '-') {
            damageBonus = -damageBonus;
        }
    }

    
    
    return [damageDice, damageSides, damageBonus];

}

module.exports = {dice, skillRoll, damageRoll, parseDamage};




