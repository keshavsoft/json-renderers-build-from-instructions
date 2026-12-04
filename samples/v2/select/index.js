import columns from "./columns.json" with { type: "json" };
import "../../../docs/dist/v3/min.js";

const start = () => {
    try {
        const spec = window.ks.jsonRenderers.build.fromInstructions.render({
            control: "select",
            type: "simple",
            data: { columns },
            targetHtmlId: "dom-render-container"
        });

        console.log("select.simple spec:", spec);
    } catch (err) {
        console.error("Error rendering select.simple:", err);
        const container = document.getElementById("dom-render-container");
        if (container) {
            container.innerHTML = `<div class="alert alert-danger">${err.message}</div>`;
        }
    }
};

window.addEventListener("DOMContentLoaded", start);
