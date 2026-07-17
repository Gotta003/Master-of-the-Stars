// convert-public.js - Targets the public folder specifically
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🎯 Starting conversion from public folder...');

// Calculate the path to the public folder
const projectRoot = path.join(__dirname, '..'); // Go up from utils to src
const publicDir = path.join(projectRoot, '..', 'public'); // Go up from src to public
const jsonFilePath = path.join(publicDir, 'star-summit.json');

console.log('📁 Project root:', projectRoot);
console.log('📁 Public directory:', publicDir);
console.log('📁 JSON file path:', jsonFilePath);

// Simple converter function
function convertBoardToText(board) {
    let text = '==============================================\n';
    text += `🎮 BOARD: ${board.name || 'Unnamed Board'}\n`;
    text += `DIFFICULTY: ${board.difficulty || 'Normal'}\n`;
    text += `SPACES: ${board.spaces?.length || 0}\n`;
    text += '==============================================\n\n';
    
    // Spaces
    text += '📍 SPACES:\n';
    text += 'ID | TYPE    | COORDINATES\n';
    text += '---|---------|------------\n';
    
    board.spaces?.forEach((space, index) => {
        const id = space.id !== undefined ? space.id : index;
        const type = getSpaceType(space.type);
        text += `${id.toString().padStart(2)} | ${type.padEnd(7)} | (${space.x || 0}, ${space.y || 0})\n`;
    });
    
    // Connections
    text += '\n🛤️  CONNECTIONS:\n';
    if (board.links?.length > 0) {
        board.links.forEach(link => {
            if (Array.isArray(link)) {
                text += `${link[0]} → ${link[1]}\n`;
            }
        });
    } else {
        text += 'Sequential connections\n';
    }
    
    return text;
}

function getSpaceType(type) {
    const typeMap = {
        '0': 'BLUE', '1': 'RED', '2': 'EVENT', '3': 'LUCKY',
        '4': 'NORMAL', '5': 'BATTLE', '6': 'SHOP', '7': 'START',
        'blue': 'BLUE', 'red': 'RED', 'event': 'EVENT', 'start': 'START'
    };
    return typeMap[type?.toString()] || 'NORMAL';
}

// Main function
function main() {
    try {
        // Check if JSON file exists
        if (!fs.existsSync(jsonFilePath)) {
            console.log('❌ JSON file not found at:', jsonFilePath);
            console.log('🔍 Looking for star-summit.json in public folder...');
            
            // List files in public directory to debug
            if (fs.existsSync(publicDir)) {
                const publicFiles = fs.readdirSync(publicDir);
                console.log('📋 Files in public folder:', publicFiles);
            } else {
                console.log('❌ Public folder not found!');
            }
            return;
        }
        
        console.log('✅ Found JSON file!');
        
        // Read and parse JSON
        const jsonData = fs.readFileSync(jsonFilePath, 'utf8');
        const board = JSON.parse(jsonData);
        
        console.log(`📋 Processing: ${board.name || 'Unnamed Board'}`);
        
        // Convert to text
        const textContent = convertBoardToText(board);
        console.log('📝 Generated content preview:');
        console.log(textContent.substring(0, 200) + '...'); // Show first 200 chars
        
        // Save file in current directory (utils folder)
        const outputFile = 'star-summit-converted.txt';
        const outputPath = path.join(__dirname, outputFile);
        
        fs.writeFileSync(outputPath, textContent);
        console.log(`✅ File saved: ${outputPath}`);
        
        // Verify
        if (fs.existsSync(outputPath)) {
            const stats = fs.statSync(outputPath);
            console.log(`📊 File size: ${stats.size} bytes`);
            console.log('🎉 Conversion successful!');
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

// Run immediately
main();