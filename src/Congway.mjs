import { isString } from "lodash";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export class Congway {
    constructor(filename) {
        this.filename = filename;
        this.rleMatrix = [];
    };

    get getBoard() {
        return ([["b","b","b","b"],["b","o","o","b"],["b","o","o","b"],["b","b","b","b"],
    ]);
    }

    getRLE() {
        const filePath = join(__dirname,"blocks",`${this.filename}.rle`);
        return readFileSync(filePath, "utf-8");
    };

    processRLE(fileSpecs = this.getRLE()) {
        const fileHeader = fileSpecs.split("\n").find(line => line.startsWith("#N ")).trim();
        switch(fileHeader) {
            case "#N Block": return [["o","o"],["o","o"]];
            case "#N Blinker": return [["o","o","o"]];
            case "#N Glider": return [["b","o","b"],["b","b","o"],["o","o","o"]];
        } 
    };

    dropBlock() {

    }
};