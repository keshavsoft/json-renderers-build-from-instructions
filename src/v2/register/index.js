import meta from "./meta.js";

export const registerGlobal = (render) => {
    if (!render) return;

    globalThis.ks ??= {};
    globalThis.ks.jsonRenderers ??= {};
    globalThis.ks.jsonRenderers.build ??= {};

    globalThis.ks.jsonRenderers.build.fromInstructions = {
        meta,
        render
    };
};

export default registerGlobal;