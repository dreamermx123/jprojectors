const fs = require("fs")
const path = require('path')
const { RecursivePreorder } = require('./RecursivePreorder.js')

const NAME_TEMPLATE_FILE = "Fastapi_basic.json"
const PATH_ROOT_DIR_PROJECT = 'D:\\work\\notifications_sprint_1\\rating_service'

const structure = RecursivePreorder(PATH_ROOT_DIR_PROJECT)

const templatesDir = path.join(__dirname, "templates_structure")
if (!fs.existsSync(templatesDir)) {
    fs.mkdirSync(templatesDir, { recursive: true })
}

const patchToTemplateFile = path.join(templatesDir, NAME_TEMPLATE_FILE)

// Сохраняем с форматированием (2 пробела)
fs.writeFileSync(patchToTemplateFile, JSON.stringify(structure, null, 2))

console.log(`Файл сохранен: ${patchToTemplateFile}`)
