const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const db = require('../src/config/db');

// ============================================
// التصنيفات الرئيسية
// ============================================
const CATEGORIES = [
    { key: 'mcu', name_ar: 'لوحات التحكم والدوائر المبرمجة', name_en: 'Microcontrollers & Boards' },
    { key: 'sensors', name_ar: 'الحساسات', name_en: 'Sensors' },
    { key: 'motors', name_ar: 'المواتير ومحركات الأقراص', name_en: 'Motors & Drivers' },
    { key: 'discretes', name_ar: 'الترانزستورات والدايودات', name_en: 'Transistors & Diodes' },
    { key: 'ics', name_ar: 'الدوائر المتكاملة (ICs)', name_en: 'Integrated Circuits (ICs)' },
    { key: 'passives', name_ar: 'المقاومات والمكثفات والكريستالات', name_en: 'Resistors, Capacitors & Crystals' },
    { key: 'relays', name_ar: 'الريلايات والمفاتيح', name_en: 'Relays & Switches' },
    { key: 'displays', name_ar: 'الشاشات ووحدات العرض', name_en: 'Displays & Modules' },
    { key: 'wireless', name_ar: 'الاتصالات اللاسلكية', name_en: 'Wireless & Communication' },
    { key: 'power', name_ar: 'الطاقة ومصادر التغذية', name_en: 'Power Supplies & Batteries' },
    { key: 'tools', name_ar: 'الأدوات والوصلات واللوحات', name_en: 'Tools, Wires & Breadboards' },
    { key: 'kits', name_ar: 'الأطقم والمشاريع الجاهزة', name_en: 'Kits & Project Accessories' },
];

// ============================================
// دالة مساعدة لتعريف المنتجات بشكل مختصر ومنظم
// ============================================
const p = (
    name_ar,
    name_en,
    brand,
    base_price,
    stock_quantity,
    catKey,
    discount_percent = 0,
    description_ar = null,
    description_en = null
) => ({
    name_ar,
    name_en,
    brand,
    base_price,
    cost_price: Math.round(base_price * 0.7 * 100) / 100,
    stock_quantity,
    catKey,
    discount_percent,
    description_ar:
        description_ar ||
        `${name_ar} (${name_en}) من ${brand} - قطعة إلكترونية أصلية وعالية الجودة من AliTech Electronics، مناسبة لمشاريع التخرج وطلبة الهندسة والهواة، ومتوافقة مع Arduino وESP32 وRaspberry Pi.`,
    description_en:
        description_en ||
        `${name_en} by ${brand} - Genuine high-quality electronic component from AliTech Electronics, ideal for engineering graduation projects, students, and makers. Compatible with Arduino, ESP32, and Raspberry Pi.`,
});

// ============================================
// مكتبة المنتجات (أكثر من 230 قطعة إلكترونية)
// ============================================
const PRODUCTS = [
    // ---------- 1. لوحات التحكم والدوائر المبرمجة (MCU & Boards) ----------
    p('أردوينو أونو R3', 'Arduino Uno R3', 'Arduino', 350, 20, 'mcu', 0),
    p('أردوينو نانو V3 CH340', 'Arduino Nano V3 CH340', 'Arduino', 275, 20, 'mcu', 0),
    p('أردوينو نانو ATmega328P أصلي', 'Arduino Nano ATmega328P', 'Arduino', 320, 10, 'mcu', 5),
    p('أردوينو ميجا 2560 R3', 'Arduino Mega 2560 R3', 'Arduino', 650, 12, 'mcu', 0),
    p('أردوينو ليوناردو R3', 'Arduino Leonardo R3', 'Arduino', 520, 8, 'mcu', 0),
    p('أردوينو برو ميني 5V 16MHz', 'Arduino Pro Mini 5V 16MHz', 'Arduino', 240, 15, 'mcu', 0),
    p('أردوينو ميكرو', 'Arduino Micro', 'Arduino', 480, 6, 'mcu', 0),
    p('أردوينو ديو', 'Arduino Due', 'Arduino', 1250, 4, 'mcu', 0),
    p('لوحة تطوير ESP32 DevKit V1 30 Pin', 'ESP32 DevKit V1 30 Pin', 'Espressif', 400, 25, 'mcu', 0),
    p('لوحة تطوير ESP32 DevKitC 38 Pin', 'ESP32 DevKitC 38 Pin', 'Espressif', 460, 15, 'mcu', 0),
    p('موديول ESP32-WROOM-32', 'ESP32-WROOM-32 Module', 'Espressif', 220, 30, 'mcu', 0),
    p('كاميرا ESP32-CAM مع OV2640', 'ESP32-CAM with OV2640', 'Espressif', 420, 12, 'mcu', 5),
    p('لوحة تطوير ESP32-S3 DevKit', 'ESP32-S3 DevKit', 'Espressif', 550, 8, 'mcu', 0),
    p('لوحة تطوير ESP8266 NodeMCU V3', 'ESP8266 NodeMCU V3 CH340', 'Espressif', 300, 20, 'mcu', 0),
    p('موديول ESP8266 ESP-01', 'ESP8266 ESP-01', 'Espressif', 110, 30, 'mcu', 0),
    p('موديول ESP8266 ESP-12F', 'ESP8266 ESP-12F', 'Espressif', 120, 25, 'mcu', 0),
    p('راسبيري باي بيكو', 'Raspberry Pi Pico', 'Raspberry Pi', 350, 12, 'mcu', 0),
    p('راسبيري باي بيكو W', 'Raspberry Pi Pico W', 'Raspberry Pi', 480, 10, 'mcu', 0),
    p('راسبيري باي 4 موديل B 2GB', 'Raspberry Pi 4 Model B 2GB', 'Raspberry Pi', 3200, 3, 'mcu', 0),
    p('راسبيري باي 4 موديل B 4GB', 'Raspberry Pi 4 Model B 4GB', 'Raspberry Pi', 4200, 2, 'mcu', 0),
    p('STM32F103C8T6 Blue Pill', 'STM32F103C8T6 Blue Pill', 'STMicroelectronics', 260, 15, 'mcu', 0),
    p('STM32F401 Black Pill', 'STM32F401 Black Pill', 'STMicroelectronics', 320, 10, 'mcu', 0),
    p('ATtiny85 Digispark', 'ATtiny85 Digispark', 'Digistump', 140, 20, 'mcu', 0),
    p('أردوينو برو ميكرو ATmega32U4', 'Arduino Pro Micro ATmega32U4', 'Arduino', 380, 8, 'mcu', 0),
    p('BBC micro:bit V2', 'BBC micro:bit V2', 'micro:bit', 950, 5, 'mcu', 0),
    p('شيلد الحساسات V5 لأردوينو', 'Arduino Sensor Shield V5', 'Generic', 95, 20, 'mcu', 0),
    p('شيلد CNC V3 لأردوينو', 'CNC Shield V3 for Arduino', 'Generic', 180, 10, 'mcu', 0),
    p('لوحة RAMPS 1.4 لطابعات 3D', 'RAMPS 1.4 Board', 'Generic', 350, 5, 'mcu', 0),
    p('Wemos D1 Mini ESP8266', 'Wemos D1 Mini ESP8266', 'Espressif', 240, 18, 'mcu', 0),
    p('لوحة LILYGO TTGO T-Display ESP32', 'LILYGO TTGO T-Display ESP32', 'LILYGO', 750, 5, 'mcu', 0),

    // ---------- 2. الحساسات (Sensors) ----------
    p('حساس الحرارة والرطوبة DHT11', 'DHT11 Temperature & Humidity Sensor', 'Generic', 45, 40, 'sensors', 0),
    p('حساس الحرارة والرطوبة DHT22', 'DHT22 / AM2302 Sensor', 'Generic', 120, 25, 'sensors', 0),
    p('حساس الحرارة الرقمي DS18B20', 'DS18B20 Waterproof Sensor', 'Generic', 45, 30, 'sensors', 0),
    p('حساس الحرارة التماثلي LM35', 'LM35 Temperature Sensor', 'Texas Instruments', 35, 30, 'sensors', 0),
    p('حساس الغاز MQ-2', 'MQ-2 Gas Sensor', 'Generic', 65, 25, 'sensors', 0),
    p('حساس الكحول MQ-3', 'MQ-3 Alcohol Sensor', 'Generic', 70, 20, 'sensors', 0),
    p('حساس غاز الميثان MQ-4', 'MQ-4 Methane Sensor', 'Generic', 85, 18, 'sensors', 0),
    p('حساس الغاز MQ-5', 'MQ-5 Gas Sensor', 'Generic', 70, 20, 'sensors', 0),
    p('حساس غاز البروبان MQ-6', 'MQ-6 LPG Sensor', 'Generic', 80, 15, 'sensors', 0),
    p('حساس أول أكسيد الكربون MQ-7', 'MQ-7 CO Sensor', 'Generic', 75, 18, 'sensors', 0),
    p('حساس الأكسجين MQ-8', 'MQ-8 Hydrogen Sensor', 'Generic', 95, 12, 'sensors', 0),
    p('حساس الغازات القابلة للاشتعال MQ-9', 'MQ-9 Combustible Gas Sensor', 'Generic', 80, 15, 'sensors', 0),
    p('حساس جودة الهواء MQ-135', 'MQ-135 Air Quality Sensor', 'Generic', 75, 25, 'sensors', 0),
    p('حساس المسافة بالموجات فوق الصوتية HC-SR04', 'HC-SR04 Ultrasonic Sensor', 'Generic', 45, 35, 'sensors', 0),
    p('حساس المسافة المقاوم للماء JSN-SR04T', 'JSN-SR04T Waterproof Ultrasonic', 'Generic', 180, 10, 'sensors', 0),
    p('حساس العوائق بالأشعة تحت الحمراء', 'IR Obstacle Avoidance Sensor', 'Generic', 25, 40, 'sensors', 0),
    p('حساس تتبع الخط 2 قناة', 'IR Line Tracking Sensor 2CH', 'Generic', 40, 25, 'sensors', 0),
    p('حساس تتبع الخط 5 قنوات', 'IR Line Tracking Sensor 5CH', 'Generic', 75, 20, 'sensors', 0),
    p('حساس تتبع الخط 8 قنوات', 'IR Line Tracking Sensor 8CH', 'Generic', 110, 12, 'sensors', 0),
    p('حساس اللهب Flame Sensor', 'Flame Sensor Module', 'Generic', 35, 30, 'sensors', 0),
    p('حساس الحركة PIR HC-SR501', 'PIR Motion Sensor HC-SR501', 'Generic', 45, 30, 'sensors', 0),
    p('حساس رطوبة التربة', 'Soil Moisture Sensor', 'Generic', 40, 35, 'sensors', 0),
    p('حساس المطر Rain Sensor', 'Rain Sensor Module', 'Generic', 35, 25, 'sensors', 0),
    p('حساس مستوى الماء', 'Water Level Sensor', 'Generic', 30, 30, 'sensors', 0),
    p('حساس الصوت KY-037', 'Sound Sensor KY-037', 'Generic', 40, 25, 'sensors', 0),
    p('حساس الصوت KY-038', 'Sound Sensor KY-038', 'Generic', 45, 20, 'sensors', 0),
    p('حساس الاهتزاز SW-420', 'Vibration Sensor SW-420', 'Generic', 40, 25, 'sensors', 0),
    p('حساس الميل SW-520D', 'Tilt Sensor SW-520D', 'Generic', 20, 30, 'sensors', 0),
    p('مفتاح مغناطيسي Reed Switch', 'Reed Switch Sensor', 'Generic', 20, 30, 'sensors', 0),
    p('حساس المجال المغناطيسي A3144', 'Hall Sensor A3144', 'Generic', 25, 30, 'sensors', 0),
    p('حساس Hall KY-003', 'Hall Sensor Module KY-003', 'Generic', 35, 25, 'sensors', 0),
    p('حساس الحركة والجيروسكوب MPU6050', 'MPU6050 Gyroscope & Accelerometer', 'Generic', 75, 25, 'sensors', 0),
    p('وحدة القياس 9 محاور MPU9250', 'MPU9250 9-Axis Sensor', 'Generic', 160, 10, 'sensors', 0),
    p('حساس التسارع ADXL345', 'ADXL345 Accelerometer', 'Generic', 85, 15, 'sensors', 0),
    p('بوصلة رقمية HMC5883L', 'HMC5883L Magnetometer', 'Generic', 90, 12, 'sensors', 0),
    p('حساس الضغط الجوي BMP180', 'BMP180 Barometric Sensor', 'Generic', 70, 15, 'sensors', 0),
    p('حساس الضغط الجوي BMP280', 'BMP280 Pressure Sensor', 'Generic', 75, 20, 'sensors', 0),
    p('حساس الحرارة والرطوبة والضغط BME280', 'BME280 Environmental Sensor', 'Generic', 110, 15, 'sensors', 0),
    p('حساس شدة الإضاءة BH1750', 'BH1750 Light Sensor', 'Generic', 60, 20, 'sensors', 0),
    p('حساس الإضاءة TEMT6000', 'TEMT6000 Light Sensor', 'Generic', 65, 15, 'sensors', 0),
    p('موديول مقاومة ضوئية LDR', 'LDR Light Sensor Module', 'Generic', 20, 30, 'sensors', 0),
    p('دايود ضوئي Photodiode', 'Photodiode Sensor', 'Vishay', 15, 30, 'sensors', 0),
    p('حساس بصمة الإصبع R307', 'R307 Fingerprint Sensor', 'Generic', 550, 6, 'sensors', 0),
    p('قارئ كروت RFID RC522', 'RFID RC522 Module', 'Generic', 85, 20, 'sensors', 0),
    p('حساس النبض Pulse Sensor', 'Pulse Sensor', 'Generic', 70, 15, 'sensors', 0),
    p('حساس نبضات القلب MAX30102', 'MAX30102 Heart Rate Sensor', 'Generic', 120, 10, 'sensors', 0),
    p('حساس نبضات القلب MAX30100', 'MAX30100 Pulse Oximeter Sensor', 'Generic', 110, 10, 'sensors', 0),
    p('موديول GPS NEO-6M', 'GPS Module NEO-6M', 'Generic', 260, 12, 'sensors', 0),
    p('موديول GPS NEO-8M', 'GPS Module NEO-8M', 'Generic', 320, 8, 'sensors', 0),
    p('مستقبل أشعة تحت الحمراء VS1838B', 'IR Receiver VS1838B', 'Generic', 15, 40, 'sensors', 0),
    p('مستقبل IR TSOP1738', 'IR Receiver TSOP1738', 'Vishay', 18, 30, 'sensors', 0),
    p('حساس اللمس TTP223', 'TTP223 Touch Sensor', 'Generic', 25, 30, 'sensors', 0),
    p('عصا التحكم Joystick KY-023', 'Joystick Module KY-023', 'Generic', 35, 25, 'sensors', 0),
    p('مُشفّر دوراني Rotary Encoder KY-040', 'Rotary Encoder KY-040', 'Generic', 30, 25, 'sensors', 0),
    p('حساس انحناء Flex Sensor 2.2 inch', 'Flex Sensor 2.2 inch', 'Generic', 180, 8, 'sensors', 0),
    p('حساس القوة FSR402', 'Force Sensor FSR402', 'Generic', 160, 10, 'sensors', 0),
    p('حساس التيار ACS712 5A', 'ACS712 Current Sensor 5A', 'Generic', 70, 20, 'sensors', 0),
    p('حساس التيار ACS712 20A', 'ACS712 Current Sensor 20A', 'Generic', 75, 18, 'sensors', 0),
    p('حساس التيار ACS712 30A', 'ACS712 Current Sensor 30A', 'Generic', 80, 15, 'sensors', 0),
    p('حساس الجهد Voltage Sensor 25V', 'Voltage Sensor Module 25V', 'Generic', 35, 25, 'sensors', 0),
    p('حساس الجهد المتردد ZMPT101B', 'ZMPT101B AC Voltage Sensor', 'Generic', 140, 10, 'sensors', 0),
    p('حساس الألوان TCS3200', 'TCS3200 Color Sensor', 'Generic', 180, 8, 'sensors', 0),
    p('حساس الألوان TCS34725', 'TCS34725 Color Sensor', 'Generic', 150, 10, 'sensors', 0),
    p('حساس الإيماءات APDS-9960', 'APDS-9960 Gesture Sensor', 'Generic', 140, 10, 'sensors', 0),
    p('حساس المسافة بالليزر VL53L0X', 'VL53L0X Time-of-Flight Sensor', 'Generic', 170, 10, 'sensors', 0),
    p('حساس المسافة بالليزر VL6180X', 'VL6180X ToF Sensor', 'Generic', 190, 8, 'sensors', 0),
    p('حساس درجة الحموضة pH', 'pH Sensor Module', 'Generic', 650, 4, 'sensors', 0),
    p('حساس عكارة المياه Turbidity', 'Turbidity Sensor', 'Generic', 260, 6, 'sensors', 0),
    p('حساس TDS لجودة المياه', 'TDS Water Quality Sensor', 'Generic', 320, 6, 'sensors', 0),
    p('حساس تخطيط القلب ECG AD8232', 'AD8232 ECG Sensor', 'Generic', 220, 8, 'sensors', 0),
    p('حساس تدفق المياه YF-S201', 'YF-S201 Water Flow Sensor', 'Generic', 120, 12, 'sensors', 0),

    // ---------- 3. المواتير ومحركات الأقراص (Motors & Drivers) ----------
    p('سيرفو موتور SG90', 'SG90 Micro Servo 9g', 'TowerPro', 55, 30, 'motors', 0),
    p('سيرفو موتور MG90S معدني', 'MG90S Metal Gear Servo', 'TowerPro', 85, 20, 'motors', 0),
    p('سيرفو موتور MG996R عزم عالي', 'MG996R High Torque Servo', 'TowerPro', 160, 15, 'motors', 0),
    p('سيرفو موتور DS3218 20KG', 'DS3218 20KG Waterproof Servo', 'DS', 320, 6, 'motors', 0),
    p('محرك خطوة 28BYJ-48 مع ULN2003', '28BYJ-48 Stepper + ULN2003', 'Generic', 55, 20, 'motors', 0),
    p('محرك خطوة NEMA17 1.8 درجة', 'NEMA17 Stepper Motor', 'Generic', 260, 10, 'motors', 0),
    p('درايفر A4988 للمحركات الخطوية', 'A4988 Stepper Driver', 'Generic', 85, 18, 'motors', 0),
    p('درايفر DRV8825 للمحركات الخطوية', 'DRV8825 Stepper Driver', 'Texas Instruments', 110, 15, 'motors', 0),
    p('درايفر TB6600 4A', 'TB6600 Stepper Driver 4A', 'Generic', 420, 5, 'motors', 0),
    p('درايفر TMC2208 صامت', 'TMC2208 Silent Stepper Driver', 'Trinamic', 160, 8, 'motors', 0),
    p('درايفر مواتير L298N', 'L298N Motor Driver Module', 'Generic', 75, 25, 'motors', 0),
    p('موديول L293D لقيادة المواتير', 'L293D Motor Driver Module', 'Generic', 65, 20, 'motors', 0),
    p('درايفر BTS7960 43A', 'BTS7960 Motor Driver 43A', 'Infineon', 180, 10, 'motors', 0),
    p('درايفر DRV8833', 'DRV8833 Motor Driver', 'Texas Instruments', 95, 12, 'motors', 0),
    p('درايفر MX1508', 'MX1508 Motor Driver', 'Generic', 60, 15, 'motors', 0),
    p('درايفر TB6612FNG', 'TB6612FNG Motor Driver', 'Toshiba', 130, 10, 'motors', 0),
    p('محرك DC جير 3-6V TT', 'TT DC Gear Motor 3-6V', 'Generic', 35, 40, 'motors', 0),
    p('محرك BO Motor', 'BO Motor', 'Generic', 40, 30, 'motors', 0),
    p('محرك DC 12V', 'DC Motor 12V', 'Generic', 60, 20, 'motors', 0),
    p('محرك Johnson عالي السرعة', 'Johnson DC Motor', 'Johnson', 65, 18, 'motors', 0),
    p('مضخة مياه صغيرة 5V', 'Mini Water Pump 5V', 'Generic', 70, 15, 'motors', 0),
    p('مضخة مياه صغيرة 12V', 'Mini Water Pump 12V', 'Generic', 110, 10, 'motors', 0),
    p('محرك براشلس A2212 1000KV', 'A2212 Brushless Motor 1000KV', 'Generic', 280, 8, 'motors', 0),
    p('منظم سرعة ESC 30A', 'ESC 30A Brushless Speed Controller', 'Generic', 190, 8, 'motors', 0),
    p('مروحة propeller 1045', 'Propeller 1045', 'Generic', 35, 20, 'motors', 0),
    p('مروحة propeller 8045', 'Propeller 8045', 'Generic', 30, 20, 'motors', 0),
    p('حامل سيرفو معدني', 'Metal Servo Bracket', 'Generic', 45, 15, 'motors', 0),
    p('شيلد قيادة مواتير L293D لأردوينو', 'L293D Motor Shield for Arduino', 'Generic', 160, 10, 'motors', 0),
    p('صمام solenoid 12V', 'Solenoid Valve 12V', 'Generic', 220, 5, 'motors', 0),

    // ---------- 4. الترانزستورات والدايودات (Transistors & Diodes) ----------
    p('ترانزستور BC547', 'BC547 NPN Transistor', 'ON Semiconductor', 3, 200, 'discretes', 0),
    p('ترانزستور BC557', 'BC557 PNP Transistor', 'ON Semiconductor', 3, 200, 'discretes', 0),
    p('ترانزستور BC548', 'BC548 NPN Transistor', 'ON Semiconductor', 3, 150, 'discretes', 0),
    p('ترانزستور BC337', 'BC337 NPN Transistor', 'ON Semiconductor', 4, 150, 'discretes', 0),
    p('ترانزستور BC327', 'BC327 PNP Transistor', 'ON Semiconductor', 4, 150, 'discretes', 0),
    p('ترانزستور 2N2222', '2N2222 NPN Transistor', 'Generic', 4, 200, 'discretes', 0),
    p('ترانزستور 2N2907', '2N2907 PNP Transistor', 'Generic', 5, 150, 'discretes', 0),
    p('ترانزستور 2N3904', '2N3904 NPN Transistor', 'Generic', 4, 180, 'discretes', 0),
    p('ترانزستور 2N3906', '2N3906 PNP Transistor', 'Generic', 4, 180, 'discretes', 0),
    p('ترانزستور باور 2N3055', '2N3055 Power Transistor', 'ON Semiconductor', 35, 40, 'discretes', 0),
    p('ترانزستور دارلينجتون TIP120', 'TIP120 Darlington Transistor', 'STMicroelectronics', 12, 80, 'discretes', 0),
    p('ترانزستور دارلينجتون TIP122', 'TIP122 Darlington Transistor', 'STMicroelectronics', 12, 80, 'discretes', 0),
    p('ترانزستور TIP127 PNP', 'TIP127 PNP Transistor', 'STMicroelectronics', 13, 60, 'discretes', 0),
    p('ترانزستور TIP31C', 'TIP31C NPN Power Transistor', 'STMicroelectronics', 10, 80, 'discretes', 0),
    p('ترانزستور TIP32C', 'TIP32C PNP Power Transistor', 'STMicroelectronics', 10, 80, 'discretes', 0),
    p('ترانزستور TIP41C', 'TIP41C NPN Transistor', 'STMicroelectronics', 12, 70, 'discretes', 0),
    p('ترانزستور TIP42C', 'TIP42C PNP Transistor', 'STMicroelectronics', 12, 70, 'discretes', 0),
    p('ترانزستور BD139', 'BD139 NPN Transistor', 'STMicroelectronics', 12, 60, 'discretes', 0),
    p('ترانزستور BD140', 'BD140 PNP Transistor', 'STMicroelectronics', 12, 60, 'discretes', 0),
    p('موسفيت IRF540N', 'IRF540N N-Channel MOSFET', 'Infineon', 25, 60, 'discretes', 0),
    p('موسفيت IRFZ44N', 'IRFZ44N N-Channel MOSFET', 'Infineon', 25, 60, 'discretes', 0),
    p('موسفيت IRF3205', 'IRF3205 MOSFET 110A', 'Infineon', 30, 40, 'discretes', 0),
    p('موسفيت IRF9540N P-Channel', 'IRF9540N P-Channel MOSFET', 'Infineon', 28, 40, 'discretes', 0),
    p('موسفيت IRLZ44N منطقي', 'IRLZ44N Logic Level MOSFET', 'Infineon', 32, 40, 'discretes', 0),
    p('ترانزستور 2N7000 MOSFET', '2N7000 MOSFET', 'ON Semiconductor', 6, 100, 'discretes', 0),
    p('ترانزستور BS170 MOSFET', 'BS170 MOSFET', 'ON Semiconductor', 6, 100, 'discretes', 0),
    p('ترانزستور S8050', 'S8050 NPN Transistor', 'Generic', 3, 180, 'discretes', 0),
    p('ترانزستور S8550', 'S8550 PNP Transistor', 'Generic', 3, 180, 'discretes', 0),
    p('ترانزستور A1015', 'A1015 PNP Transistor', 'Generic', 3, 150, 'discretes', 0),
    p('ترانزستور C1815', 'C1815 NPN Transistor', 'Generic', 3, 150, 'discretes', 0),
    p('دايود 1N4001', '1N4001 Rectifier Diode', 'Vishay', 2, 300, 'discretes', 0),
    p('دايود 1N4004', '1N4004 Rectifier Diode', 'Vishay', 2, 250, 'discretes', 0),
    p('دايود 1N4007', '1N4007 Rectifier Diode', 'Vishay', 2, 400, 'discretes', 0),
    p('دايود 1N5408 3A', '1N5408 Power Diode 3A', 'Vishay', 4, 150, 'discretes', 0),
    p('دايود شوتكي 1N5819', '1N5819 Schottky Diode', 'Vishay', 4, 150, 'discretes', 0),
    p('دايود شوتكي 1N5822', '1N5822 Schottky Diode 3A', 'Vishay', 5, 120, 'discretes', 0),
    p('دايود إشارة 1N4148', '1N4148 Signal Diode', 'Vishay', 1.5, 300, 'discretes', 0),
    p('دايود زينر 5.1V', 'Zener Diode 5.1V 1N4733A', 'Vishay', 3, 150, 'discretes', 0),
    p('دايود زينر 12V', 'Zener Diode 12V 1N4742A', 'Vishay', 3, 150, 'discretes', 0),
    p('دايود زينر 3.3V', 'Zener Diode 3.3V 1N4728A', 'Vishay', 3, 150, 'discretes', 0),
    p('قنطرة توحيد DB107', 'DB107 Bridge Rectifier', 'Generic', 8, 80, 'discretes', 0),
    p('قنطرة توحيد KBP206', 'KBP206 Bridge Rectifier 2A', 'Generic', 10, 60, 'discretes', 0),
    p('LED 5mm أحمر', '5mm Red LED', 'Generic', 1, 500, 'discretes', 0),
    p('LED 5mm أخضر', '5mm Green LED', 'Generic', 1, 500, 'discretes', 0),
    p('LED 5mm أزرق', '5mm Blue LED', 'Generic', 1.5, 400, 'discretes', 0),
    p('LED 5mm أبيض', '5mm White LED', 'Generic', 1.5, 400, 'discretes', 0),
    p('LED 5mm أصفر', '5mm Yellow LED', 'Generic', 1, 400, 'discretes', 0),
    p('LED RGB 5mm', '5mm RGB LED', 'Generic', 4, 150, 'discretes', 0),
    p('LED أشعة تحت الحمراء 5mm', '5mm IR LED', 'Generic', 3, 150, 'discretes', 0),

    // ---------- 5. الدوائر المتكاملة ICs ----------
    p('مؤقت NE555', 'NE555 Timer IC', 'Texas Instruments', 5, 150, 'ics', 0),
    p('مكبر تشغيلي LM358', 'LM358 Op-Amp IC', 'Texas Instruments', 6, 120, 'ics', 0),
    p('مكبر تشغيلي LM324', 'LM324 Quad Op-Amp', 'Texas Instruments', 7, 100, 'ics', 0),
    p('مكبر تشغيلي LM741', 'LM741 Op-Amp', 'Texas Instruments', 6, 100, 'ics', 0),
    p('مقارن جهد LM393', 'LM393 Comparator', 'Texas Instruments', 6, 100, 'ics', 0),
    p('مقارن جهد LM339', 'LM339 Quad Comparator', 'Texas Instruments', 8, 80, 'ics', 0),
    p('منظم جهد LM7805 5V', 'LM7805 Voltage Regulator 5V', 'Texas Instruments', 5, 120, 'ics', 0),
    p('منظم جهد LM7812 12V', 'LM7812 Voltage Regulator 12V', 'Texas Instruments', 5, 100, 'ics', 0),
    p('منظم جهد LM7905 سالب', 'LM7905 Negative Regulator', 'Texas Instruments', 6, 80, 'ics', 0),
    p('منظم جهد قابل للتعديل LM317', 'LM317 Adjustable Regulator', 'Texas Instruments', 7, 100, 'ics', 0),
    p('منظم جهد AMS1117-3.3', 'AMS1117-3.3 Regulator', 'AMS', 5, 120, 'ics', 0),
    p('منظم جهد AMS1117-5.0', 'AMS1117-5.0 Regulator', 'AMS', 5, 120, 'ics', 0),
    p('IC قيادة مواتير L293D', 'L293D Motor Driver IC', 'Texas Instruments', 25, 60, 'ics', 0),
    p('IC دارلينجتون ULN2003', 'ULN2003 Darlington Array', 'Texas Instruments', 8, 100, 'ics', 0),
    p('IC دارلينجتون ULN2803', 'ULN2803 Darlington Array', 'Texas Instruments', 12, 80, 'ics', 0),
    p('مُسجّل إزاحة 74HC595', '74HC595 Shift Register', 'Texas Instruments', 7, 100, 'ics', 0),
    p('مُسجّل إزاحة 74HC165', '74HC165 Shift Register', 'Texas Instruments', 8, 80, 'ics', 0),
    p('عداد عشري CD4017', 'CD4017 Decade Counter', 'Texas Instruments', 7, 80, 'ics', 0),
    p('عداد CD4026', 'CD4026 Counter IC', 'Texas Instruments', 9, 60, 'ics', 0),
    p('متعدد الاهتزاز CD4047', 'CD4047 Multivibrator IC', 'Texas Instruments', 10, 60, 'ics', 0),
    p('فاك تشفير 74HC138', '74HC138 Decoder', 'Texas Instruments', 7, 80, 'ics', 0),
    p('فاك تشفير 74HC139', '74HC139 Decoder', 'Texas Instruments', 7, 80, 'ics', 0),
    p('بوابة NOT 74HC04', '74HC04 Hex Inverter', 'Texas Instruments', 5, 100, 'ics', 0),
    p('بوابة AND 74HC08', '74HC08 Quad AND Gate', 'Texas Instruments', 6, 100, 'ics', 0),
    p('بوابة OR 74HC32', '74HC32 Quad OR Gate', 'Texas Instruments', 6, 100, 'ics', 0),
    p('بوابة XOR 74HC86', '74HC86 Quad XOR Gate', 'Texas Instruments', 7, 80, 'ics', 0),
    p('مفك ترميز 74LS47', '74LS47 BCD Decoder', 'Texas Instruments', 9, 60, 'ics', 0),
    p('مفك ترميز 74LS48', '74LS48 BCD Decoder', 'Texas Instruments', 10, 60, 'ics', 0),
    p('عداد 74LS90', '74LS90 Counter IC', 'Texas Instruments', 8, 60, 'ics', 0),
    p('ملتِبِكس CD4051', 'CD4051 Analog Multiplexer', 'Texas Instruments', 8, 70, 'ics', 0),
    p('مفتاح تناظري CD4066', 'CD4066 Quad Switch', 'Texas Instruments', 10, 60, 'ics', 0),
    p('مكبر صوت LM386', 'LM386 Audio Amplifier', 'Texas Instruments', 7, 100, 'ics', 0),
    p('مكبر صوت TDA7297', 'TDA7297 Audio Amplifier', 'STMicroelectronics', 45, 30, 'ics', 0),
    p('ADC MCP3008 8 قنوات', 'MCP3008 8-Channel ADC', 'Microchip', 65, 40, 'ics', 0),
    p('ADC ADS1115 16-bit', 'ADS1115 16-bit ADC', 'Texas Instruments', 55, 50, 'ics', 0),
    p('DAC MCP4725', 'MCP4725 DAC Module', 'Microchip', 65, 30, 'ics', 0),
    p('ساعة حقيقية DS1302', 'DS1302 RTC IC', 'Maxim', 15, 60, 'ics', 0),
    p('ساعة حقيقية DS1307', 'DS1307 RTC IC', 'Maxim', 18, 60, 'ics', 0),
    p('ساعة حقيقية DS3231', 'DS3231 RTC Module', 'Maxim', 45, 40, 'ics', 0),
    p('ذاكرة EEPROM 24C256', '24C256 EEPROM', 'Microchip', 15, 60, 'ics', 0),
    p('ذاكرة EEPROM AT24C02', 'AT24C02 EEPROM', 'Microchip', 8, 80, 'ics', 0),
    p('IC اتصال MAX232', 'MAX232 RS232 IC', 'Texas Instruments', 15, 50, 'ics', 0),
    p('IC USB-UART CH340G', 'CH340G USB to Serial IC', 'WCH', 15, 60, 'ics', 0),
    p('IC USB-UART CP2102', 'CP2102 USB to UART', 'Silicon Labs', 45, 30, 'ics', 0),
    p('عازل ضوئي PC817', 'PC817 Optocoupler', 'Sharp', 6, 120, 'ics', 0),
    p('عازل ضوئي 4N35', '4N35 Optocoupler', 'Vishay', 10, 80, 'ics', 0),
    p('عازل ضوئي MOC3021', 'MOC3021 Optotriac', 'ON Semiconductor', 12, 60, 'ics', 0),
    p('عازل ضوئي MCT2E', 'MCT2E Optocoupler', 'Vishay', 8, 80, 'ics', 0),
    p('عازل ضوئي سريع 6N137', '6N137 High Speed Optocoupler', 'Vishay', 20, 40, 'ics', 0),
    p('متحكم ATmega328P-PU', 'ATmega328P-PU Microcontroller', 'Microchip', 120, 25, 'ics', 0),
    p('متحكم ATmega16A', 'ATmega16A Microcontroller', 'Microchip', 85, 20, 'ics', 0),
    p('متحكم STM32F103C8T6 IC', 'STM32F103C8T6 IC', 'STMicroelectronics', 110, 20, 'ics', 0),

    // ---------- 6. المقاومات والمكثفات والكريستالات ----------
    p('طقم مقاومات 600 قطعة 1/4W', '600pcs Resistor Kit 1/4W', 'Generic', 85, 15, 'passives', 0),
    p('مقاومات 220 أوم (10 قطع)', '220 Ohm Resistors (10pcs)', 'Generic', 5, 60, 'passives', 0),
    p('مقاومات 330 أوم (10 قطع)', '330 Ohm Resistors (10pcs)', 'Generic', 5, 60, 'passives', 0),
    p('مقاومات 1 كيلو أوم (10 قطع)', '1k Ohm Resistors (10pcs)', 'Generic', 5, 60, 'passives', 0),
    p('مقاومات 2.2 كيلو أوم (10 قطع)', '2.2k Ohm Resistors (10pcs)', 'Generic', 5, 50, 'passives', 0),
    p('مقاومات 4.7 كيلو أوم (10 قطع)', '4.7k Ohm Resistors (10pcs)', 'Generic', 5, 50, 'passives', 0),
    p('مقاومات 10 كيلو أوم (10 قطع)', '10k Ohm Resistors (10pcs)', 'Generic', 5, 70, 'passives', 0),
    p('مقاومات 100 كيلو أوم (10 قطع)', '100k Ohm Resistors (10pcs)', 'Generic', 5, 50, 'passives', 0),
    p('مقاومة متغيرة 10K خطية', '10K Linear Potentiometer', 'Generic', 15, 50, 'passives', 0),
    p('مقاومة متغيرة 100K', '100K Potentiometer', 'Generic', 15, 40, 'passives', 0),
    p('مقاومة ضبط دقيقة 3362 10K', '3362 Trimpot 10K', 'Generic', 12, 40, 'passives', 0),
    p('مكثف سيراميك 100nF (20 قطعة)', '100nF Ceramic Capacitor (20pcs)', 'Generic', 15, 50, 'passives', 0),
    p('مكثف سيراميك 10nF (10 قطع)', '10nF Ceramic Capacitor (10pcs)', 'Generic', 10, 40, 'passives', 0),
    p('مكثف سيراميك 22pF (20 قطعة)', '22pF Ceramic Capacitor (20pcs)', 'Generic', 10, 40, 'passives', 0),
    p('مكثف سيراميك 33pF (10 قطع)', '33pF Ceramic Capacitor (10pcs)', 'Generic', 10, 40, 'passives', 0),
    p('مكثف إلكتروليتي 1uF 50V', '1uF 50V Electrolytic Capacitor', 'Generic', 3, 100, 'passives', 0),
    p('مكثف إلكتروليتي 10uF 25V', '10uF 25V Electrolytic Capacitor', 'Generic', 3, 100, 'passives', 0),
    p('مكثف إلكتروليتي 47uF 25V', '47uF 25V Electrolytic Capacitor', 'Generic', 4, 100, 'passives', 0),
    p('مكثف إلكتروليتي 100uF 25V', '100uF 25V Electrolytic Capacitor', 'Generic', 4, 100, 'passives', 0),
    p('مكثف إلكتروليتي 220uF 25V', '220uF 25V Electrolytic Capacitor', 'Generic', 5, 80, 'passives', 0),
    p('مكثف إلكتروليتي 470uF 25V', '470uF 25V Electrolytic Capacitor', 'Generic', 6, 80, 'passives', 0),
    p('مكثف إلكتروليتي 1000uF 16V', '1000uF 16V Electrolytic Capacitor', 'Generic', 8, 60, 'passives', 0),
    p('مكثف إلكتروليتي 1000uF 25V', '1000uF 25V Electrolytic Capacitor', 'Generic', 10, 50, 'passives', 0),
    p('ملف حثي 10uH', '10uH Inductor', 'Generic', 5, 60, 'passives', 0),
    p('ملف حثي 100uH', '100uH Inductor', 'Generic', 6, 50, 'passives', 0),
    p('ملف حثي 1mH', '1mH Inductor', 'Generic', 7, 40, 'passives', 0),
    p('كريستال 16MHz', '16MHz Crystal Oscillator', 'Generic', 5, 60, 'passives', 0),
    p('كريستال 11.0592MHz', '11.0592MHz Crystal', 'Generic', 5, 60, 'passives', 0),
    p('كريستال 8MHz', '8MHz Crystal Oscillator', 'Generic', 5, 60, 'passives', 0),
    p('كريستال 32.768kHz', '32.768kHz Crystal', 'Generic', 6, 50, 'passives', 0),

    // ---------- 7. الريلايات والمفاتيح ----------
    p('موديول ريلاي 5V قناة واحدة', '5V Relay Module 1-Channel', 'Generic', 45, 30, 'relays', 0),
    p('موديول ريلاي 5V قناتين', '5V Relay Module 2-Channel', 'Generic', 75, 20, 'relays', 0),
    p('موديول ريلاي 5V 4 قنوات', '5V Relay Module 4-Channel', 'Generic', 130, 15, 'relays', 0),
    p('موديول ريلاي 5V 8 قنوات', '5V Relay Module 8-Channel', 'Generic', 240, 8, 'relays', 0),
    p('ريلاي 5V SRD-05VDC-SL-C', '5V Relay SRD-05VDC-SL-C', 'Songle', 25, 40, 'relays', 0),
    p('ريلاي 12V', '12V Relay', 'Songle', 30, 30, 'relays', 0),
    p('ريلاي 24V', '24V Relay', 'Songle', 35, 25, 'relays', 0),
    p('ريلاي固态 SSR 25DA', 'Solid State Relay SSR-25DA', 'Generic', 95, 10, 'relays', 0),
    p('زرار ضغط 4 أرجل', 'Push Button 4-Pin', 'Generic', 2, 100, 'relays', 0),
    p('زرار ضغط 6x6 مم', '6x6mm Tactile Switch', 'Generic', 1.5, 150, 'relays', 0),
    p('زرار ضغط 12x12 مم', '12x12mm Tactile Switch', 'Generic', 3, 100, 'relays', 0),
    p('مفتاح Toggle', 'Toggle Switch', 'Generic', 15, 40, 'relays', 0),
    p('مفتاح Slide', 'Slide Switch', 'Generic', 3, 80, 'relays', 0),
    p('مفتاح نهاية الحركة Limit Switch', 'Limit Switch', 'Generic', 25, 40, 'relays', 0),
    p('مفتاح Micro Switch', 'Micro Switch', 'Generic', 15, 40, 'relays', 0),
    p('مفتاح دوار Rotary Switch', 'Rotary Switch', 'Generic', 25, 30, 'relays', 0),
    p('مفتاح DIP 8 مفاتيح', 'DIP Switch 8-Position', 'Generic', 12, 50, 'relays', 0),
    p('لوحة مفاتيح 4x4', '4x4 Membrane Keypad', 'Generic', 55, 20, 'relays', 0),
    p('لوحة مفاتيح 4x3', '4x3 Membrane Keypad', 'Generic', 45, 20, 'relays', 0),
    p('لوحة مفاتيح 1x4', '1x4 Membrane Keypad', 'Generic', 25, 25, 'relays', 0),
    p('زر طوارئ Emergency Stop', 'Emergency Stop Button', 'Generic', 65, 10, 'relays', 0),

    // ---------- 8. الشاشات ووحدات العرض ----------
    p('شاشة LCD 16x2 أزرق', 'LCD 16x2 Blue', 'Generic', 85, 25, 'displays', 0),
    p('شاشة LCD 16x2 مع I2C', 'LCD 16x2 with I2C', 'Generic', 110, 35, 'displays', 0),
    p('شاشة LCD 20x4 مع I2C', 'LCD 20x4 with I2C', 'Generic', 180, 10, 'displays', 0),
    p('شاشة OLED 0.96 بوصة I2C', 'OLED 0.96 inch I2C', 'Generic', 95, 45, 'displays', 0),
    p('شاشة OLED 1.3 بوصة I2C', 'OLED 1.3 inch I2C', 'Generic', 130, 25, 'displays', 0),
    p('شاشة TFT 1.8 بوصة ST7735', 'TFT 1.8 inch ST7735', 'Generic', 160, 15, 'displays', 0),
    p('شاشة TFT 2.4 بوصة ILI9341', 'TFT 2.4 inch ILI9341', 'Generic', 260, 12, 'displays', 0),
    p('شاشة TFT 3.5 بوصة', 'TFT 3.5 inch Display', 'Generic', 450, 6, 'displays', 0),
    p('شاشة Nokia 5110', 'Nokia 5110 LCD', 'Generic', 80, 20, 'displays', 0),
    p('شاشة 7-Segment رقم واحد', '7-Segment Single Digit', 'Generic', 5, 80, 'displays', 0),
    p('شاشة 4 أرقام TM1637', 'TM1637 4-Digit Display', 'Generic', 45, 25, 'displays', 0),
    p('شاشة 4 أرقام 7-Segment 12Pin', '4-Digit 7-Segment 12Pin', 'Generic', 25, 30, 'displays', 0),
    p('ماتريكس MAX7219 نقطية', 'MAX7219 Dot Matrix Module', 'Generic', 85, 15, 'displays', 0),
    p('ماتريكس LED 8x8', '8x8 LED Matrix', 'Generic', 35, 20, 'displays', 0),
    p('شاشة Nextion 2.4 بوصة', 'Nextion 2.4 inch HMI Display', 'Nextion', 650, 4, 'displays', 0),

    // ---------- 9. الاتصالات اللاسلكية ----------
    p('موديول NRF24L01+', 'NRF24L01+ Wireless Module', 'Nordic', 65, 25, 'wireless', 0),
    p('موديول NRF24L01+PA+LNA', 'NRF24L01+PA+LNA Long Range', 'Nordic', 130, 12, 'wireless', 0),
    p('موديول بلوتوث HC-05', 'HC-05 Bluetooth Module', 'Generic', 160, 20, 'wireless', 0),
    p('موديول بلوتوث HC-06', 'HC-06 Bluetooth Module', 'Generic', 150, 18, 'wireless', 0),
    p('موديول بلوتوث BLE HM-10', 'HM-10 BLE Bluetooth Module', 'Generic', 180, 10, 'wireless', 0),
    p('موديول GSM SIM800L', 'SIM800L GSM Module', 'SIMCom', 320, 10, 'wireless', 0),
    p('موديول GSM SIM900A', 'SIM900A GSM Module', 'SIMCom', 380, 8, 'wireless', 0),
    p('موديول LoRa Ra-02 SX1278', 'LoRa Ra-02 SX1278 Module', 'Semtech', 260, 8, 'wireless', 0),
    p('طقم إرسال واستقبال 433MHz', '433MHz RF Transmitter & Receiver', 'Generic', 55, 25, 'wireless', 0),
    p('طقم إرسال واستقبال 315MHz', '315MHz RF Transmitter & Receiver', 'Generic', 50, 20, 'wireless', 0),
    p('طقم ريموت وأشعة تحت الحمراء', 'IR Remote Control Kit', 'Generic', 45, 25, 'wireless', 0),
    p('هوائي WiFi 2.4GHz', '2.4GHz WiFi Antenna', 'Generic', 30, 20, 'wireless', 0),
    p('هوائي GSM', 'GSM Antenna', 'Generic', 35, 20, 'wireless', 0),
    p('هوائي GPS', 'GPS Antenna', 'Generic', 45, 15, 'wireless', 0),
    p('موديول صوت بلوتوث', 'Bluetooth Audio Module', 'Generic', 120, 10, 'wireless', 0),

    // ---------- 10. الطاقة ومصادر التغذية ----------
    p('منظم جهد LM2596 Buck قابل للتعديل', 'LM2596 Buck Converter Adjustable', 'Generic', 55, 30, 'power', 0),
    p('منظم LM2596 مع شاشة', 'LM2596 Module with Display', 'Generic', 85, 15, 'power', 0),
    p('منظم XL4015 5A Buck', 'XL4015 5A Buck Converter', 'Generic', 95, 15, 'power', 0),
    p('منظم MT3608 Boost', 'MT3608 Boost Converter', 'Generic', 40, 25, 'power', 0),
    p('منظم XL6009 Boost', 'XL6009 Boost Converter', 'Generic', 85, 15, 'power', 0),
    p('شاحن بطارية TP4056 مع حماية', 'TP4056 Charger with Protection', 'Generic', 25, 35, 'power', 0),
    p('شاحن بطارية TP4056 بدون حماية', 'TP4056 Charger Module', 'Generic', 18, 30, 'power', 0),
    p('حامل بطارية 18650 خلية واحدة', '18650 Battery Holder 1-Cell', 'Generic', 15, 40, 'power', 0),
    p('حامل بطارية 18650 خليتين', '18650 Battery Holder 2-Cell', 'Generic', 25, 30, 'power', 0),
    p('حامل بطارية 18650 3 خلايا', '18650 Battery Holder 3-Cell', 'Generic', 35, 25, 'power', 0),
    p('حامل بطارية 18650 4 خلايا', '18650 Battery Holder 4-Cell', 'Generic', 45, 20, 'power', 0),
    p('بطارية ليثيوم 18650 3000mAh', '18650 Lithium Battery 3000mAh', 'Generic', 120, 30, 'power', 0),
    p('بطارية 9V', '9V Battery', 'Generic', 35, 30, 'power', 0),
    p('وصلة بطارية 9V', '9V Battery Snap Connector', 'Generic', 5, 60, 'power', 0),
    p('محول 12V 2A', '12V 2A Power Adapter', 'Generic', 160, 15, 'power', 0),
    p('محول 5V 2A', '5V 2A Power Adapter', 'Generic', 90, 20, 'power', 0),
    p('محول 5V 1A', '5V 1A Power Adapter', 'Generic', 60, 20, 'power', 0),
    p('موديول تغذية Breadboard MB102', 'MB102 Breadboard Power Supply', 'Generic', 45, 25, 'power', 0),
    p('محول رافع 0.9-5V إلى 5V', 'DC-DC Boost 0.9-5V to 5V', 'Generic', 35, 25, 'power', 0),
    p('لوح طاقة شمسية 6V 1W', 'Solar Panel 6V 1W', 'Generic', 95, 15, 'power', 0),
    p('لوح طاقة شمسية 6V 2W', 'Solar Panel 6V 2W', 'Generic', 150, 10, 'power', 0),
    p('شاحن طاقة شمسية', 'Solar Charger Module', 'Generic', 85, 15, 'power', 0),
    p('حامل فيوز Fuse Holder', 'Fuse Holder', 'Generic', 15, 40, 'power', 0),
    p('فيوز 5A', 'Blade Fuse 5A', 'Generic', 5, 50, 'power', 0),
    p('فيوز 10A', 'Blade Fuse 10A', 'Generic', 5, 50, 'power', 0),
    p('شاحن 4 بطاريات 18650', '4-Slot 18650 Battery Charger', 'Generic', 160, 10, 'power', 0),
    p('مقبس DC أنثى', 'DC Jack Female', 'Generic', 8, 60, 'power', 0),
    p('مقبس DC ذكر', 'DC Jack Male', 'Generic', 5, 60, 'power', 0),
    p('موصل XT60 زوج', 'XT60 Connector Pair', 'Generic', 25, 30, 'power', 0),

    // ---------- 11. الأدوات والوصلات واللوحات ----------
    p('لوحة تجارب Breadboard 830', 'Breadboard 830 Points', 'Generic', 45, 30, 'tools', 0),
    p('لوحة تجارب Breadboard 400', 'Breadboard 400 Points', 'Generic', 25, 30, 'tools', 0),
    p('لوحة تجارب Breadboard 170', 'Breadboard 170 Points', 'Generic', 12, 40, 'tools', 0),
    p('أسلاك Jumper ذكر-ذكر 40', 'Jumper Wires M-M 40pcs', 'Generic', 20, 40, 'tools', 0),
    p('أسلاك Jumper ذكر-أنثى 40', 'Jumper Wires M-F 40pcs', 'Generic', 20, 40, 'tools', 0),
    p('أسلاك Jumper أنثى-أنثى 40', 'Jumper Wires F-F 40pcs', 'Generic', 20, 40, 'tools', 0),
    p('شريط Dupont 40Pin', 'Dupont Ribbon Cable 40Pin', 'Generic', 25, 30, 'tools', 0),
    p('ملاقط Alligator Clips 10 قطع', 'Alligator Clips 10pcs', 'Generic', 35, 25, 'tools', 0),
    p('أسلاك اختبار Test Leads', 'Multimeter Test Leads', 'Generic', 45, 25, 'tools', 0),
    p('كاوية لحام 60W قابلة للتعديل', '60W Adjustable Soldering Iron', 'Generic', 160, 15, 'tools', 0),
    p('سلك لحام 60/40 100 جرام', 'Solder Wire 60/40 100g', 'Generic', 65, 20, 'tools', 0),
    p('معجون لحام Flux', 'Soldering Flux', 'Generic', 25, 25, 'tools', 0),
    p('شفاط لحام Desoldering Pump', 'Desoldering Pump', 'Generic', 35, 20, 'tools', 0),
    p('حامل كاوية مع عدسة', 'Third Hand Soldering Stand', 'Generic', 85, 15, 'tools', 0),
    p('أداة تقشير الأسلاك Wire Stripper', 'Wire Stripper', 'Generic', 45, 20, 'tools', 0),
    p('بنسة كrimp Crimping Tool', 'Crimping Tool', 'Generic', 120, 10, 'tools', 0),
    p('أفوميتر رقمي DT830D', 'Digital Multimeter DT830D', 'Generic', 140, 15, 'tools', 0),
    p('أفوميتر UNI-T UT33C', 'UNI-T UT33C Multimeter', 'UNI-T', 450, 6, 'tools', 0),
    p('طقم مفكات 32 في 1', '32-in-1 Screwdriver Set', 'Generic', 130, 12, 'tools', 0),
    p('ملقط دقيق Tweezers', 'Precision Tweezers', 'Generic', 35, 25, 'tools', 0),
    p('طقم أنابيب حرارية Heat Shrink', 'Heat Shrink Tube Kit', 'Generic', 45, 20, 'tools', 0),
    p('لوحة تثقيب Perfboard 5x7', 'Perfboard 5x7cm', 'Generic', 15, 40, 'tools', 0),
    p('لوحة تثقيب Perfboard 7x9', 'Perfboard 7x9cm', 'Generic', 20, 35, 'tools', 0),
    p('لوحة تثقيب Perfboard 9x15', 'Perfboard 9x15cm', 'Generic', 30, 25, 'tools', 0),
    p('لوحة نحاسية Copper Clad 10x15', 'Copper Clad Board 10x15cm', 'Generic', 40, 20, 'tools', 0),
    p('طرف توصيل 2Pin Terminal Block', 'Terminal Block 2-Pin', 'Generic', 5, 80, 'tools', 0),
    p('طرف توصيل 3Pin Terminal Block', 'Terminal Block 3-Pin', 'Generic', 7, 60, 'tools', 0),
    p('طقم موصلات JST', 'JST Connector Kit', 'Generic', 45, 15, 'tools', 0),
    p('موصلات Banana Plugs', 'Banana Plugs', 'Generic', 25, 25, 'tools', 0),
    p('كابل USB Type-C', 'USB Type-C Cable', 'Generic', 35, 30, 'tools', 0),
    p('كابل Micro USB', 'Micro USB Cable', 'Generic', 30, 30, 'tools', 0),
    p('كابل USB-B لأردوينو', 'USB-B Cable for Arduino', 'Generic', 35, 25, 'tools', 0),
    p('م programmer USBasp', 'USBasp AVR Programmer', 'Generic', 95, 12, 'tools', 0),
    p('محول USB-TTL CH340', 'CH340 USB-TTL Converter', 'Generic', 60, 20, 'tools', 0),
    p('أوسيلوسكوب DSO138', 'DSO138 Mini Oscilloscope Kit', 'Generic', 380, 5, 'tools', 0),
    p('محلل منطق 8 قنوات', '8-Channel Logic Analyzer', 'Generic', 160, 10, 'tools', 0),
    p('أفوميتر Clamp Meter', 'Digital Clamp Meter', 'Generic', 380, 5, 'tools', 0),
    p('مسدس شمع Hot Glue Gun', 'Hot Glue Gun', 'Generic', 95, 12, 'tools', 0),
    p('أعواد شمع Glue Sticks', 'Hot Glue Sticks', 'Generic', 15, 25, 'tools', 0),
    p('حامل لوحات PCB Holder', 'PCB Holder', 'Generic', 85, 12, 'tools', 0),
    p('سوار مضاد للكهرباء الساكنة', 'Anti-Static Wrist Strap', 'Generic', 35, 20, 'tools', 0),
    p('روابط كابلات Cable Ties', 'Cable Ties Pack', 'Generic', 15, 30, 'tools', 0),
    p('شريط لحام حراري', 'Electrical Tape', 'Generic', 15, 40, 'tools', 0),
    p('سلك سيليكون 22AWG', '22AWG Silicone Wire', 'Generic', 15, 30, 'tools', 0),

    // ---------- 12. الأطقم والمشاريع الجاهزة ----------
    p('طقم Arduino Starter Kit', 'Arduino Starter Kit', 'Arduino', 1200, 8, 'kits', 10),
    p('طقم RFID Starter Kit', 'RFID Starter Kit', 'Generic', 650, 10, 'kits', 0),
    p('طقم 37 حساس', '37-in-1 Sensor Kit', 'Generic', 650, 12, 'kits', 5),
    p('طقم 16 حساس', '16-in-1 Sensor Kit', 'Generic', 350, 15, 'kits', 0),
    p('شاسيه سيارة 2WD', '2WD Smart Car Chassis', 'Generic', 220, 15, 'kits', 0),
    p('شاسيه سيارة 4WD', '4WD Smart Car Chassis', 'Generic', 320, 10, 'kits', 0),
    p('طقم سيارة ذكية مع L298N', 'Smart Car Kit with L298N', 'Generic', 650, 8, 'kits', 0),
    p('طقم تجنب العوائق', 'Obstacle Avoidance Kit', 'Generic', 550, 8, 'kits', 0),
    p('طقم تتبع الخط', 'Line Follower Kit', 'Generic', 480, 8, 'kits', 0),
    p('طقم سيارة بلوتوث', 'Bluetooth Car Kit', 'Generic', 850, 6, 'kits', 0),
    p('طقم ذراع روبوت 4DOF', '4DOF Robotic Arm Kit', 'Generic', 950, 5, 'kits', 0),
    p('طقم ESP32 IoT Starter Kit', 'ESP32 IoT Starter Kit', 'Espressif', 1350, 6, 'kits', 0),
    p('طقم المنزل الذكي', 'Smart Home Kit', 'Generic', 750, 6, 'kits', 0),
    p('طقم إنذار حريق', 'Fire Alarm Kit', 'Generic', 220, 12, 'kits', 0),
    p('طقم تحكم في مستوى الماء', 'Water Level Controller Kit', 'Generic', 260, 10, 'kits', 0),
    p('منظم حرارة W1209', 'W1209 Temperature Controller', 'Generic', 95, 20, 'kits', 0),
    p('طقم ري أوتوماتيكي', 'Auto Irrigation Kit', 'Generic', 380, 8, 'kits', 0),
    p('مروحة صغيرة 5V', 'Mini Cooling Fan 5V', 'Generic', 45, 25, 'kits', 0),
    p('مروحة صغيرة 12V', 'Mini Cooling Fan 12V', 'Generic', 65, 20, 'kits', 0),
    p('حافظة أكريليك أردوينو أونو', 'Acrylic Case for Arduino Uno', 'Generic', 85, 15, 'kits', 0),
    p('حافظة أكريليك ESP32', 'Acrylic Case for ESP32', 'Generic', 65, 15, 'kits', 0),
    p('علبة مسامير وصواميل 120 قطعة', 'Screws & Nuts Box 120pcs', 'Generic', 55, 20, 'kits', 0),
    p('طقم فواصل Standoffs', 'Standoffs Kit', 'Generic', 65, 15, 'kits', 0),
    p('علبة مشروع إلكتروني Project Box', 'Electronics Project Box', 'Generic', 45, 20, 'kits', 0),
    p('طقم تدريب لحام DIY', 'DIY Soldering Practice Kit', 'Generic', 120, 12, 'kits', 0),
    p('طقم LED Chaser', 'LED Chaser Kit', 'Generic', 95, 15, 'kits', 0),
    p('طقم راديو FM', 'FM Radio Kit', 'Generic', 140, 10, 'kits', 0),
    p('طقم حساس ركن السيارة', 'Ultrasonic Parking Sensor Kit', 'Generic', 260, 8, 'kits', 0),
    p('طقم ساعة رقمية', 'Digital Clock Kit', 'Generic', 180, 10, 'kits', 0),
    p('طقم متتبع شمسي', 'Solar Tracker Kit', 'Generic', 450, 6, 'kits', 0),
];

// ============================================
// أسعار الشحن (محافظات ومراكز مختارة)
// ============================================
const SHIPPING_RATES = [
    ['أسيوط', 'أسيوط', 50],
    ['أسيوط', 'أسيوط الجديدة', 55],
    ['أسيوط', 'ديروط', 60],
    ['أسيوط', 'منفلوط', 60],
    ['أسيوط', 'القوصية', 65],
    ['أسيوط', 'أبنوب', 60],
    ['أسيوط', 'الفتح', 60],
    ['أسيوط', 'ساحل سليم', 65],
    ['أسيوط', 'البداري', 65],
    ['أسيوط', 'صدفا', 65],
    ['أسيوط', 'الغنايم', 65],
    ['أسيوط', 'أبو تيج', 65],
    ['القاهرة', 'القاهرة', 70],
    ['القاهرة', 'مدينة نصر', 70],
    ['القاهرة', 'المعادي', 70],
    ['القاهرة', 'مصر الجديدة', 70],
    ['القاهرة', 'حلوان', 75],
    ['القاهرة', 'شبرا', 70],
    ['القاهرة', 'التجمع الخامس', 75],
    ['الجيزة', 'الجيزة', 70],
    ['الجيزة', '6 أكتوبر', 75],
    ['الجيزة', 'الشيخ زايد', 75],
    ['الجيزة', 'الهرم', 70],
    ['الجيزة', 'إمبابة', 70],
    ['الإسكندرية', 'الإسكندرية', 75],
    ['الإسكندرية', 'سيدي جابر', 75],
    ['الإسكندرية', 'العجمي', 80],
    ['الإسكندرية', 'برج العرب', 80],
    ['المنيا', 'المنيا', 65],
    ['سوهاج', 'سوهاج', 65],
    ['قنا', 'قنا', 70],
    ['الأقصر', 'الأقصر', 75],
    ['أسوان', 'أسوان', 80],
    ['الشرقية', 'الزقازيق', 70],
    ['الغربية', 'طنطا', 70],
    ['الدقهلية', 'المنصورة', 70],
    ['القليوبية', 'بنها', 70],
    ['الفيوم', 'الفيوم', 70],
    ['بني سويف', 'بني سويف', 65],
    ['بورسعيد', 'بورسعيد', 75],
    ['السويس', 'السويس', 75],
    ['الإسماعيلية', 'الإسماعيلية', 75],
    ['دمياط', 'دمياط', 75],
    ['كفر الشيخ', 'كفر الشيخ', 70],
    ['البحيرة', 'دمنهور', 70],
    ['مطروح', 'مرسى مطروح', 85],
];

const COUPONS = [
    { code: 'ALI10', discount_percent: 10, max_uses: 500, expires_at: '2027-12-31T23:59:59.000Z' },
    { code: 'STUDENT10', discount_percent: 10, max_uses: 1000, expires_at: '2027-12-31T23:59:59.000Z' },
];

// ============================================
// التشغيل الرئيسي
// ============================================
async function seed() {
    const FORCE = process.argv.includes('--force');

    console.log('\n==================================================');
    console.log('🌱 AliTech Electronics - Database Seeding');
    console.log('==================================================\n');

    try {
        // 1. التحقق من وجود منتجات سابقة
        const existingProducts = await db.query('SELECT COUNT(*) FROM products');
        const prodCount = parseInt(existingProducts.rows[0].count, 10);

        if (prodCount > 0 && !FORCE) {
            console.log(`⚠️  يوجد بالفعل ${prodCount} منتج في الداتابيز.`);
            console.log('ℹ️  لتحديث وإعادة إدخال المكتبة كاملة استخدم: node scripts/seed.js --force\n');
        } else {
            await db.query('BEGIN');
            try {
                if (FORCE) {
                    console.log('🧹 جاري مسح المنتجات والتصنيفات القديمة (--force)...');
                    await db.query('DELETE FROM restock_requests');
                    await db.query('DELETE FROM wishlist');
                    await db.query('DELETE FROM reviews');
                    await db.query('DELETE FROM products');
                    await db.query('DELETE FROM categories');
                    await db.query('ALTER SEQUENCE categories_id_seq RESTART WITH 1');
                    await db.query('ALTER SEQUENCE products_id_seq RESTART WITH 1');
                }

                // 2. إدخال التصنيفات
                const catMap = {};
                for (const cat of CATEGORIES) {
                    const existingCat = await db.query('SELECT id FROM categories WHERE name_en = $1', [cat.name_en]);
                    if (existingCat.rows.length > 0) {
                        catMap[cat.key] = existingCat.rows[0].id;
                    } else {
                        const insertedCat = await db.query(
                            'INSERT INTO categories (name_ar, name_en) VALUES ($1, $2) RETURNING id',
                            [cat.name_ar, cat.name_en]
                        );
                        catMap[cat.key] = insertedCat.rows[0].id;
                    }
                }
                console.log(`✅ تم تجهيز ${CATEGORIES.length} تصنيف رئيسي.`);

                // 3. إدخال المنتجات
                let insertedProducts = 0;
                for (let i = 0; i < PRODUCTS.length; i++) {
                    const item = PRODUCTS[i];
                    const categoryId = catMap[item.catKey] || null;

                    const baseSlug = item.name_en
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/^-|-$/g, '');
                    const slug = `${baseSlug || 'product'}-${i + 1}`;

                    await db.query(
                        `INSERT INTO products (
                            name_ar, name_en, slug, description_ar, description_en,
                            base_price, cost_price, stock_quantity, discount_percent,
                            category_id, brand, images, is_active
                         ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,TRUE)`,
                        [
                            item.name_ar,
                            item.name_en,
                            slug,
                            item.description_ar,
                            item.description_en,
                            item.base_price,
                            item.cost_price,
                            item.stock_quantity,
                            item.discount_percent,
                            categoryId,
                            item.brand,
                            JSON.stringify([]),
                        ]
                    );
                    insertedProducts++;
                }
                console.log(`✅ تم إدخال ${insertedProducts} منتج إلكتروني بنجاح.`);

                await db.query('COMMIT');
            } catch (innerErr) {
                await db.query('ROLLBACK');
                throw innerErr;
            }
        }

        // 4. إدخال أسعار الشحن (لو الجدول فاضي أو مع --force)
        const shippingCountRes = await db.query('SELECT COUNT(*) FROM shipping_rates');
        const shippingCount = parseInt(shippingCountRes.rows[0].count, 10);

        if (shippingCount === 0 || FORCE) {
            if (FORCE) await db.query('DELETE FROM shipping_rates');
            for (const [gov, center, cost] of SHIPPING_RATES) {
                const exists = await db.query(
                    'SELECT id FROM shipping_rates WHERE governorate = $1 AND center = $2',
                    [gov, center]
                );
                if (exists.rows.length === 0) {
                    await db.query(
                        'INSERT INTO shipping_rates (governorate, center, cost) VALUES ($1, $2, $3)',
                        [gov, center, cost]
                    );
                }
            }
            console.log(`✅ تم تجهيز ${SHIPPING_RATES.length} سعر شحن.`);
        } else {
            console.log(`ℹ️  يوجد بالفعل ${shippingCount} سعر شحن.`);
        }

        // 5. إدخال كوبونات الخصم (ON CONFLICT DO NOTHING)
        for (const c of COUPONS) {
            await db.query(
                `INSERT INTO coupons (code, discount_percent, max_uses, expires_at, is_active)
                 VALUES ($1, $2, $3, $4, TRUE)
                 ON CONFLICT (code) DO NOTHING`,
                [c.code, c.discount_percent, c.max_uses, c.expires_at]
            );
        }
        console.log(`✅ تم تجهيز كوبونات الخصم (ALI10 / STUDENT10).`);

        console.log('\n🎉 اكتمل Seed الداتابيز بنجاح!\n');
    } catch (err) {
        console.error('❌ خطأ أثناء الـ Seed:', err.message);
        process.exitCode = 1;
    } finally {
        await db.pool.end();
    }
}

seed();