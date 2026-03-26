/*:
 * @target MZ
 * @plugindesc Ciclo día/noche automático (usa tiempo del mapa)
 * @author Fer
 */

(() => {

    //DEBE SER IGUAL QUE EN TU OTRO PLUGIN
    const FRAMES_POR_DIA = 60 * 10;

    //CONFIGURACIÓN DE COLORES (R, G, B, Gray)
    const TONO_DIA = [0, 0, 0, 0];
    const TONO_ATARDECER = [68, -34, -34, 0];
    const TONO_NOCHE = [-102, -102, -68, 0];

    //OBTENER FRAMES DEL OTRO PLUGIN
    // truco: leer desde Scene_Map
    function obtenerFrames(scene) {
        return scene ? scene._framesTiempo || 0 : 0;
    }

    //HOOK UPDATE
    const _Scene_Map_update = Scene_Map.prototype.update;

    Scene_Map.prototype.update = function() {
        _Scene_Map_update.call(this);

        //GUARDAMOS LOS FRAMES (para compartir entre plugins)
        if (this._framesTiempo === undefined) {
            this._framesTiempo = 0;
        }

        this._framesTiempo++;

        //PROGRESO DEL DÍA
        let progreso = this._framesTiempo / FRAMES_POR_DIA;

        if (progreso > 1) {
            this._framesTiempo = 0;
            progreso = 0;
        }

        // FASES
        let tono;

        if (progreso < 0.5) {
            //DÍA
            tono = TONO_DIA;

        } else if (progreso < 0.7) {
            //ATARDECER
            tono = TONO_ATARDECER;

        } else {
            // NOCHE
            tono = TONO_NOCHE;
        }

        //APLICAR TONO SUAVEMENTE
        $gameScreen.startTint(tono, 60);
    };

})();