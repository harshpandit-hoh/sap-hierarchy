const fs = require('fs');
const path = require('path');

const INPUT_CSV = 'input.csv'; // Matches your folder setup
const OUTPUT_JS = 'data.js';   // Bypasses browser security

function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }
    result.push(current.trim());
    return result;
}

function convertCsvToJsHierarchy() {
    try {
        const csvPath = path.join(__dirname, INPUT_CSV);
        if (!fs.existsSync(csvPath)) {
            console.error(`Error: "${INPUT_CSV}" not found.`);
            return;
        }
        
        const fileContent = fs.readFileSync(csvPath, 'utf-8');
        const lines = fileContent.split(/\r?\n/).filter(line => line.trim() !== '');
        
        const headers = parseCSVLine(lines[0]);
        const rowLabelIdx = headers.indexOf('Row Labels');
        const levelIdx = headers.indexOf('Level');
        
        const metricCols = ['BUDGET', 'ACTUAL_COSTS', 'COMMITMENT', 'ASSIGNED', 'BUDGET_AVAIL', 'ORIGINAL_BUDGET'];
        const metricIndices = {};
        metricCols.forEach(col => metricIndices[col] = headers.indexOf(col));

        const tree = [];
        let currentL1 = null;
        let currentL2 = null;

        for (let i = 1; i < lines.length; i++) {
            const row = parseCSVLine(lines[i]);
            const name = row[rowLabelIdx];
            const rawLevel = row[levelIdx];
            if (!name || !rawLevel || name.toLowerCase().includes('total')) continue;

            const level = Math.floor(parseFloat(rawLevel));
            const metrics = {};
            metricCols.forEach(col => {
                const idx = metricIndices[col];
                const rawVal = (idx !== -1 && row[idx]) ? row[idx].replace(/[^0-9.-]/g, '') : '0';
                metrics[col] = rawVal ? parseFloat(rawVal) : 0.0;
            });

            if (level === 1) {
                currentL1 = { name, level, ...metrics, children: [] };
                tree.push(currentL1);
                currentL2 = null;
            } else if (level === 2) {
                currentL2 = { name, level, ...metrics, children: [] };
                if (currentL1) currentL1.children.push(currentL2);
            } else if (level === 3) {
                const nodeL3 = { name, level, ...metrics };
                if (currentL2) currentL2.children.push(nodeL3);
                else if (currentL1) currentL1.children.push(nodeL3);
            }
        }

        // Wrap the payload inside a global JS variable assignment statement
        const jsContent = `const hierarchyData = ${JSON.stringify(tree, null, 2)};`;
        
        fs.writeFileSync(path.join(__dirname, OUTPUT_JS), jsContent, 'utf-8');
        console.log(`\x1b[32m✔ Success!\x1b[0m Created browser-friendly data pool: ${OUTPUT_JS}`);

    } catch (error) {
        console.error("An error occurred:", error.message);
    }
}

convertCsvToJsHierarchy();
