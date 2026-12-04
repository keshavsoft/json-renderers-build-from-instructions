import columns from "./columns.json" with { type: "json" };
import data from "./data.json" with { type: "json" };

const start = () => {
    try {
        const spec = window.ks.jsonRenderers.build.fromInstructions.render({
            control: "menu",
            type: "bs5",
            data: { columns },
            targetHtmlId: "dom-render-container",
            showLog: true
        });

        console.log("menu:", spec);
    } catch (err) {
        console.error("Error rendering select.simple:", err);
        const container = document.getElementById("dom-render-container");
        if (container) {
            container.innerHTML = `<div class="alert alert-danger">${err.message}</div>`;
        }
    }
};

window.addEventListener("DOMContentLoaded", start);
