const fs = require('fs')
const path = require('path')

const ignoreDir = {
    ".git": true,
    "node_modules": true,
    "venv": true,
    "__pycache__": true,
}

const contest = {
    "__init__.py": true
}

/**
 * Функция рекурсивного обхода деррикторий
 * @param {string} pathToProject - путь к корневой дерриктории проекта
 */
function RecursivePreorder(pathToProject) {
    const structure = []
    const rootPath = path.normalize(pathToProject)

    function scan(dirPath) {
        const np = path.normalize(dirPath)
        const stat = fs.statSync(np);
        const bname = path.basename(np)
        if (stat.isDirectory() && !ignoreDir[bname]) {
            const dirData = fs.readdirSync(np)
            for (let content of dirData) {

                const unionPath = path.join(np, content)
                const statIn = fs.statSync(unionPath);
                const itemName = path.basename(unionPath)

                if (statIn.isDirectory() && !ignoreDir[itemName]) {
                    structure.push(unionPath)
                    scan(unionPath)
                }
                if (statIn.isFile() && contest[itemName]) {
                    structure.push(unionPath)
                }

            }
        }
    }
    scan(rootPath)
    return structure.map(fullPath => {
        return path.relative(rootPath, fullPath)
    })
}

module.exports = { RecursivePreorder, }