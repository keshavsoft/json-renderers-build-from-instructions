import renderFunc from "json-renderers-run-instructions";
import appendToDom from "@keshavsoft/json-to-dom";
import registerGlobal from "./register/index.js";

// Main build renderer: Public API accepting clean single options object (no targetHtmlId)
const startFunc = ({ control, type, data, targetHtmlId, showLog = false }) => {
    let localMainType = control;
    let localSubType = type;

    const spec = renderFunc({
        instructionMainKey: localMainType,
        instructionSubKey: localSubType,
        data: { columns: data?.columns }
    });

    appendToDom({
        appendPosition: "replace", showLog,
        jsonSpec: spec,
        targetHtmlId
    });

    return true;
};

registerGlobal(startFunc);

export {
    startFunc
};

export default startFunc;