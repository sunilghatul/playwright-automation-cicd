import fs from "fs";
import {parse} from 'csv-parse/sync';

console.log("--- TEST FILE IS LOADING ---");
export class csvHelper {

    

    static readCSV(filepath : string) : Record <string, string>[]
    {
       return  parse(fs.readFileSync(filepath , "utf-8"), {
            columns : true, // first row as header
            skip_empty_lines:true,  // skip empty rows
            trim : true
        }) as Record <string, string> []
    }
}