function toggleEvLo(id) {
    $gameMap._events[id].lo=!$gameMap._events[id].lo;
}

function getEvLo(id) {
    return $gameMap._events[id].lo;
}

(function() {
    var tmp = Game_CharacterBase.prototype.initMembers;
    Game_CharacterBase.prototype.initMembers = function() {
        tmp.call(this);
        this.lo=false;
    };
})();