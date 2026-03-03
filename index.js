"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
// ==========================================
// 2. Хранилище данных (Mock Database)
// ==========================================
var carDatabase = [
    { id: 1, manufacturer: 'Toyota', model: 'Camry', year: 2022, condition: 'New', price: 25000 },
    { id: 2, manufacturer: 'BMW', model: 'X5', year: 2019, condition: 'Used', price: 45000 },
];
var nextId = 3; // Счетчик для генерации новых ID
// ==========================================
// 3. CRUD Операции
// ==========================================
// CREATE: Создание новой машины
function createCar(manufacturer, model, year, condition, price) {
    var newCar = {
        id: nextId++,
        manufacturer: manufacturer,
        model: model,
        year: year,
        condition: condition,
        price: price
    };
    carDatabase.push(newCar);
    console.log("\n\u2705 \u041C\u0430\u0448\u0438\u043D\u0430 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E! ID: ".concat(newCar.id));
    return newCar;
}
// READ: Чтение всех машин или поиск по ID
function readCars(id) {
    console.log('\n--- Каталог автомобилей ---');
    if (id !== undefined) {
        var car = carDatabase.find(function (c) { return c.id === id; });
        if (car) {
            printCar(car);
        }
        else {
            console.log("\u274C \u041C\u0430\u0448\u0438\u043D\u0430 \u0441 ID ".concat(id, " \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430."));
        }
    }
    else {
        if (carDatabase.length === 0) {
            console.log('Каталог пуст.');
        }
        else {
            carDatabase.forEach(printCar);
        }
    }
    console.log('---------------------------\n');
}
// UPDATE: Обновление данных машины
function updateCar(id, updates) {
    var index = carDatabase.findIndex(function (c) { return c.id === id; });
    if (index === -1) {
        console.log("\u274C \u041C\u0430\u0448\u0438\u043D\u0430 \u0441 ID ".concat(id, " \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430."));
        return false;
    }
    // Объединяем старые данные с новыми
    carDatabase[index] = __assign(__assign(__assign({}, carDatabase[index]), updates), { id: id }); // ID менять нельзя
    console.log("\u2705 \u041C\u0430\u0448\u0438\u043D\u0430 \u0441 ID ".concat(id, " \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430."));
    return true;
}
// DELETE: Удаление машины
function deleteCar(id) {
    var initialLength = carDatabase.length;
    carDatabase = carDatabase.filter(function (c) { return c.id !== id; });
    if (carDatabase.length < initialLength) {
        console.log("\u2705 \u041C\u0430\u0448\u0438\u043D\u0430 \u0441 ID ".concat(id, " \u0443\u0434\u0430\u043B\u0435\u043D\u0430."));
        return true;
    }
    else {
        console.log("\u274C \u041C\u0430\u0448\u0438\u043D\u0430 \u0441 ID ".concat(id, " \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430."));
        return false;
    }
}
// Вспомогательная функция для красивого вывода
function printCar(car) {
    console.log("[ID: ".concat(car.id, "] ").concat(car.manufacturer, " ").concat(car.model, " (").concat(car.year, ")"));
    console.log("   \u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435: ".concat(car.condition, ", \u0426\u0435\u043D\u0430: $").concat(car.price.toLocaleString()));
}
// ==========================================
// 4. Консольный интерфейс (CLI)
// ==========================================
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function askQuestion(query) {
    return new Promise(function (resolve) { return rl.question(query, resolve); });
}
function mainMenu() {
    return __awaiter(this, void 0, void 0, function () {
        var _loop_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _loop_1 = function () {
                        var choice, _b, idStr, manuf, mod, yearStr, condInput, priceStr, condition, upIdStr, upId_1, newPriceStr, newYearStr, updates, delIdStr;
                        return __generator(this, function (_c) {
                            switch (_c.label) {
                                case 0:
                                    console.log('\n=== DEALERSHIP MANAGER ===');
                                    console.log('1. Показать все машины (Read All)');
                                    console.log('2. Найти машину по ID (Read One)');
                                    console.log('3. Добавить машину (Create)');
                                    console.log('4. Обновить машину (Update)');
                                    console.log('5. Удалить машину (Delete)');
                                    console.log('6. Выход');
                                    return [4 /*yield*/, askQuestion('Выберите действие (1-6): ')];
                                case 1:
                                    choice = _c.sent();
                                    _b = choice;
                                    switch (_b) {
                                        case '1': return [3 /*break*/, 2];
                                        case '2': return [3 /*break*/, 3];
                                        case '3': return [3 /*break*/, 5];
                                        case '4': return [3 /*break*/, 11];
                                        case '5': return [3 /*break*/, 17];
                                        case '6': return [3 /*break*/, 19];
                                    }
                                    return [3 /*break*/, 20];
                                case 2:
                                    readCars();
                                    return [3 /*break*/, 21];
                                case 3: return [4 /*yield*/, askQuestion('Введите ID машины: ')];
                                case 4:
                                    idStr = _c.sent();
                                    readCars(Number(idStr));
                                    return [3 /*break*/, 21];
                                case 5: return [4 /*yield*/, askQuestion('Производитель: ')];
                                case 6:
                                    manuf = _c.sent();
                                    return [4 /*yield*/, askQuestion('Модель: ')];
                                case 7:
                                    mod = _c.sent();
                                    return [4 /*yield*/, askQuestion('Год выпуска: ')];
                                case 8:
                                    yearStr = _c.sent();
                                    return [4 /*yield*/, askQuestion('Состояние (New/Used): ')];
                                case 9:
                                    condInput = _c.sent();
                                    return [4 /*yield*/, askQuestion('Цена: ')];
                                case 10:
                                    priceStr = _c.sent();
                                    condition = (condInput.toLowerCase() === 'new') ? 'New' : 'Used';
                                    createCar(manuf, mod, Number(yearStr), condition, Number(priceStr));
                                    return [3 /*break*/, 21];
                                case 11: return [4 /*yield*/, askQuestion('ID машины для обновления: ')];
                                case 12:
                                    upIdStr = _c.sent();
                                    upId_1 = Number(upIdStr);
                                    if (!carDatabase.find(function (c) { return c.id === upId_1; })) return [3 /*break*/, 15];
                                    return [4 /*yield*/, askQuestion('Новая цена (оставьте пустым, чтобы не менять): ')];
                                case 13:
                                    newPriceStr = _c.sent();
                                    return [4 /*yield*/, askQuestion('Новый год (оставьте пустым): ')];
                                case 14:
                                    newYearStr = _c.sent();
                                    updates = {};
                                    if (newPriceStr)
                                        updates.price = Number(newPriceStr);
                                    if (newYearStr)
                                        updates.year = Number(newYearStr);
                                    updateCar(upId_1, updates);
                                    return [3 /*break*/, 16];
                                case 15:
                                    console.log('Машина не найдена.');
                                    _c.label = 16;
                                case 16: return [3 /*break*/, 21];
                                case 17: return [4 /*yield*/, askQuestion('ID машины для удаления: ')];
                                case 18:
                                    delIdStr = _c.sent();
                                    deleteCar(Number(delIdStr));
                                    return [3 /*break*/, 21];
                                case 19:
                                    console.log('Выход из программы...');
                                    rl.close();
                                    process.exit(0);
                                    _c.label = 20;
                                case 20:
                                    console.log('Неверный выбор, попробуйте снова.');
                                    _c.label = 21;
                                case 21: return [2 /*return*/];
                            }
                        });
                    };
                    _a.label = 1;
                case 1:
                    if (!true) return [3 /*break*/, 3];
                    return [5 /*yield**/, _loop_1()];
                case 2:
                    _a.sent();
                    return [3 /*break*/, 1];
                case 3: return [2 /*return*/];
            }
        });
    });
}
// Запуск приложения
mainMenu();
