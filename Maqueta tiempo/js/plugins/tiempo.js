/*:
 * @target MZ
 * @plugindesc Sistema Unificado: Tiempo, Ciclo Día/Noche y Exportación a HUD
 * @author Fernando
 * * @help
 * Este plugin controla todo y manda los datos a las variables:
 * Variable 10: Día actual
 * Variable 11: Reloj (HH:MM)
 * Variable 12: Progreso diario (0-100)
 */

(() => {
    // --- CONFIGURACIÓN ---
    const VAR_DIA = 10;
    const VAR_RELOJ = 11;
    const VAR_PROGRESO = 12;

    const DIAS_LIMITE = 3;
    const FRAMES_POR_DIA = 60 * 60; // 1 minuto real = 1 día en juego

    // TONOS DE COLOR [R, G, B, Gray]
    const TONO_DIA = [0, 0, 0, 0];
    const TONO_ATARDECER = [68, -34, -34, 0];
    const TONO_NOCHE = [-102, -102, -68, 0];

    let dias = 1;
    let frames = 0;
    let activo = false;

    // --- INICIALIZACIÓN ---
    const _Scene_Map_start = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function() {
        _Scene_Map_start.call(this);
        if (!activo) {
            dias = 1;
            frames = 0;
            activo = true;
            $gameScreen.startFadeIn(30);
        }
    };

    // --- BUCLE PRINCIPAL ---
    const _Scene_Map_update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _Scene_Map_update.call(this);

        if (activo && !$gameMessage.isBusy()) { // El tiempo se detiene si hay mensajes
            frames++;

            let progreso = frames / FRAMES_POR_DIA;
            
            // 1. CÁLCULO DE TIEMPO PARA HUD
            let horas = Math.floor(progreso * 24);
            let minutos = Math.floor((progreso * 24 * 60) % 60);
            let tiempoStr = String(horas).padStart(2, "0") + ":" + String(minutos).padStart(2, "0");

            // 2. ACTUALIZAR VARIABLES PARA HUD MAKER
            $gameVariables.setValue(VAR_DIA, dias);
            $gameVariables.setValue(VAR_RELOJ, tiempoStr);
            $gameVariables.setValue(VAR_PROGRESO, Math.floor(progreso * 100));

            // 3. LÓGICA DE CICLO DÍA/NOCHE (TONOS)
            let tonoActual;
            if (progreso < 0.5) { // Mañana y Mediodía
                tonoActual = TONO_DIA;
            } else if (progreso < 0.7) { // Tarde / Atardecer
                tonoActual = TONO_ATARDECER;
            } else { // Noche
                tonoActual = TONO_NOCHE;
            }
            
            // Aplicar el tono (60 frames de transición para que sea suave)
            $gameScreen.startTint(tonoActual, 60);

            // 4. CAMBIO DE DÍA
            if (frames >= FRAMES_POR_DIA) {
                frames = 0;
                dias++;
                $gameMessage.add("Ha amanecido el Día " + dias);
            }

            // 5. DERROTA
            if (dias > DIAS_LIMITE) {
                activo = false;
                $gameMessage.add("El tiempo se ha agotado...");
                SceneManager.goto(Scene_Gameover); // O tu lógica de reinicio
            }
        }
    };
})();