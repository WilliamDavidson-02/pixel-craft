import type { Sprite } from "pixi.js";

import { getCellFromKey } from "@/core/chunks";
import { createGroundSprite } from "@/core/terrain/ground";
import { CHUNK, TILE } from "@/lib/config";
import { getPerlinNoise } from "@/lib/utils/perlinNoise";
import { getIsometricTilePositions } from "@/lib/utils/position";
import type { ChunkKey, Layer } from "@/types/chunks";
import { type TileCallback } from "@/types/tiles";

export const loopTiles = <T>(width: number, height: number, callback: TileCallback<T>): T[] => {
    const results: T[] = [];

    for (let row = 0; row < height; row++) {
        for (let col = 0; col < width; col++) {
            results.push(callback(row, col));
        }
    }

    return results;
};

export const createTiles = (key: ChunkKey): Record<Layer, Sprite[]> => {
    const cellValue = getCellFromKey(key);
    const perlin = getPerlinNoise(cellValue.col, cellValue.row);

    const tiles: Record<Layer, Sprite[]> = { static: [], stack: [] };

    loopTiles(CHUNK.SIZE, CHUNK.SIZE, (row, col) => {
        const currentRow = cellValue.row * CHUNK.SIZE + row;
        const currentCol = cellValue.col * CHUNK.SIZE + col;

        const { xPosTile, yPosTile } = getIsometricTilePositions(
            currentRow,
            currentCol,
            TILE.WIDTH_HALF,
            TILE.HEIGHT_HALF
        );

        const { sprite, layer } = createGroundSprite({
            xPosTile,
            yPosTile,
            perlin,
            row,
            col,
            chunkCol: cellValue.col,
            chunkRow: cellValue.row
        });

        tiles[layer].push(sprite);
    });

    return tiles;
};
