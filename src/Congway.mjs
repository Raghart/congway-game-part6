import { readFileSync } from "node:fs";
import { join } from "node:path";

export class CongwayGame {
    constructor(filename) {
        this.filename = filename;
    };

    getRLE() {
        const filePath = join(__dirname,"blocks",`${this.filename}.rle`);
        return readFileSync(filePath, "utf-8");
    };
};