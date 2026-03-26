/*:
 * @target MZ
 * @plugindesc UI diálogos personalizada
 */

(() => {

    // 🎨 Cambiar estilo de texto
    const _Window_Message_resetFontSettings =
        Window_Message.prototype.resetFontSettings;

    Window_Message.prototype.resetFontSettings = function() {
        _Window_Message_resetFontSettings.call(this);

        this.contents.fontSize = 26; // tamaño
        this.changeTextColor("#00FFAA"); // color futurista 😈
    };

    // 🧱 Fondo transparente
    const _Window_Message_initialize =
        Window_Message.prototype.initialize;

    Window_Message.prototype.initialize = function(rect) {
        _Window_Message_initialize.call(this, rect);

        this.setBackgroundType(1); // 0 normal, 1 oscuro, 2 transparente
    
    };

})();