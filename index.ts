import * as readline from 'readline';

// ==========================================
// 1. Интерфейсы и Типы
// ==========================================

type Condition = 'New' | 'Used';

interface Car {
  id: number;
  manufacturer: string;
  model: string;
  year: number;
  condition: Condition;
  price: number;
}

// ==========================================
// 2. Хранилище данных (Mock Database)
// ==========================================

let carDatabase: Car[] = [
  { id: 1, manufacturer: 'Toyota', model: 'Camry', year: 2022, condition: 'New', price: 25000 },
  { id: 2, manufacturer: 'BMW', model: 'X5', year: 2019, condition: 'Used', price: 45000 },
];

let nextId = 3; // Счетчик для генерации новых ID

// ==========================================
// 3. CRUD Операции
// ==========================================

// CREATE: Создание новой машины
function createCar(manufacturer: string, model: string, year: number, condition: Condition, price: number): Car {
  const newCar: Car = {
    id: nextId++,
    manufacturer,
    model,
    year,
    condition,
    price
  };
  carDatabase.push(newCar);
  console.log(`\n✅ Машина добавлена успешно! ID: ${newCar.id}`);
  return newCar;
}

// READ: Чтение всех машин или поиск по ID
function readCars(id?: number): void {
  console.log('\n--- Каталог автомобилей ---');
  
  if (id !== undefined) {
    const car = carDatabase.find(c => c.id === id);
    if (car) {
      printCar(car);
    } else {
      console.log(`❌ Машина с ID ${id} не найдена.`);
    }
  } else {
    if (carDatabase.length === 0) {
      console.log('Каталог пуст.');
    } else {
      carDatabase.forEach(printCar);
    }
  }
  console.log('---------------------------\n');
}

// UPDATE: Обновление данных машины
function updateCar(id: number, updates: Partial<Car>): boolean {
  const index = carDatabase.findIndex(c => c.id === id);
  
  if (index === -1) {
    console.log(`❌ Машина с ID ${id} не найдена.`);
    return false;
  }

  // Объединяем старые данные с новыми
  carDatabase[index] = { ...carDatabase[index], ...updates, id }; // ID менять нельзя
  
  console.log(`✅ Машина с ID ${id} обновлена.`);
  return true;
}

// DELETE: Удаление машины
function deleteCar(id: number): boolean {
  const initialLength = carDatabase.length;
  carDatabase = carDatabase.filter(c => c.id !== id);

  if (carDatabase.length < initialLength) {
    console.log(`✅ Машина с ID ${id} удалена.`);
    return true;
  } else {
    console.log(`❌ Машина с ID ${id} не найдена.`);
    return false;
  }
}

// Вспомогательная функция для красивого вывода
function printCar(car: Car) {
  console.log(`[ID: ${car.id}] ${car.manufacturer} ${car.model} (${car.year})`);
  console.log(`   Состояние: ${car.condition}, Цена: $${car.price.toLocaleString()}`);
}

// ==========================================
// 4. Консольный интерфейс (CLI)
// ==========================================

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(query: string): Promise<string> {
  return new Promise(resolve => rl.question(query, resolve));
}

async function mainMenu() {
  while (true) {
    console.log('\n=== DEALERSHIP MANAGER ===');
    console.log('1. Показать все машины (Read All)');
    console.log('2. Найти машину по ID (Read One)');
    console.log('3. Добавить машину (Create)');
    console.log('4. Обновить машину (Update)');
    console.log('5. Удалить машину (Delete)');
    console.log('6. Выход');

    const choice = await askQuestion('Выберите действие (1-6): ');

    switch (choice) {
      case '1':
        readCars();
        break;
      
      case '2':
        const idStr = await askQuestion('Введите ID машины: ');
        readCars(Number(idStr));
        break;

      case '3':
        const manuf = await askQuestion('Производитель: ');
        const mod = await askQuestion('Модель: ');
        const yearStr = await askQuestion('Год выпуска: ');
        const condInput = await askQuestion('Состояние (New/Used): ');
        const priceStr = await askQuestion('Цена: ');

        const condition = (condInput.toLowerCase() === 'new') ? 'New' : 'Used';
        
        createCar(
          manuf, 
          mod, 
          Number(yearStr), 
          condition, 
          Number(priceStr)
        );
        break;

      case '4':
        const upIdStr = await askQuestion('ID машины для обновления: ');
        const upId = Number(upIdStr);
        
        // Проверка существования перед обновлением
        if (carDatabase.find(c => c.id === upId)) {
            const newPriceStr = await askQuestion('Новая цена (оставьте пустым, чтобы не менять): ');
            const newYearStr = await askQuestion('Новый год (оставьте пустым): ');
            
            const updates: Partial<Car> = {};
            if (newPriceStr) updates.price = Number(newPriceStr);
            if (newYearStr) updates.year = Number(newYearStr);

            updateCar(upId, updates);
        } else {
            console.log('Машина не найдена.');
        }
        break;

      case '5':
        const delIdStr = await askQuestion('ID машины для удаления: ');
        deleteCar(Number(delIdStr));
        break;

      case '6':
        console.log('Выход из программы...');
        rl.close();
        process.exit(0);

      default:
        console.log('Неверный выбор, попробуйте снова.');
    }
  }
}

// Запуск приложения
mainMenu();