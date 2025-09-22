import { readFileSync } from "node:fs";
import { join } from "node:path";

export class Congway {
    constructor(filename) {
        this.filename = filename;
        this.rleMatrix = [];
    };

    getRLE() {
        const filePath = join(__dirname,"blocks",`${this.filename}.rle`);
        return readFileSync(filePath, "utf-8");
    };

    processRLE(fileSpecs = this.getRLE()) {
        console.log(fileSpecs);
        return [["o","o"],["o","o"]]
    };
};