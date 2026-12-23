import { Application } from "pixi.js";
import { useEffect, useRef } from "react";

/**
 * There will be three stages of the game loop
 *
 * - Input, this will mostly only subscribe the commands and handle a input queue
 * - Tick, this will run logic based on a set step interval for i.e uppdating entities, applying commands, physics, collisions, rules and cleanup
 * - Render, this stage is responsible for rendering the ui based on the first two stages actions
 */

export const GameLoop = () => {
    const gameRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const app = new Application();

        const init = async () => {
            if (!gameRef.current) return;

            await app.init({
                resizeTo: window,
                antialias: false
            });

            gameRef.current.appendChild(app.canvas);
        };

        const clear = () => {
            app.destroy();
        };

        init();

        return () => clear();
    }, []);

    return <div ref={gameRef} />;
};
