const fs = require('fs')
const path = require('path')

const NAME_TEMPLATE_FILE = "Fastapi_basic.json"
const PATH_ROOT_DIR_CREATE_PROJECT = 'D:\\work\\jprojectors\\йцу'

const templatePatch = path.join(__dirname, "templates_structure", NAME_TEMPLATE_FILE)

const content = JSON.parse(fs.readFileSync(templatePatch, "utf8"))

content.forEach(element => {
    const fullPath = path.join(PATH_ROOT_DIR_CREATE_PROJECT, element)

    try {
        // Проверяем по расширению или другим признакам
        if (!path.extname(element) || element.endsWith('/')) {
            // Скорее всего папка
            fs.mkdirSync(fullPath, { recursive: true })
            console.log(`📁 Папка создана: ${fullPath}`)
        } else {
            // Файл
            const dirPath = path.dirname(fullPath)
            fs.mkdirSync(dirPath, { recursive: true })
            fs.writeFileSync(fullPath, '')
            console.log(`📄 Файл создан: ${fullPath}`)
        }
    } catch (error) {
        console.error(`Ошибка при создании ${fullPath}:`, error.message)
    }
});