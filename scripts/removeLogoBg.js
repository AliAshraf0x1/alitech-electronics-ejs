const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputPath = path.join(__dirname, '..', 'public', 'images', 'logo.png');
const backupPath = path.join(__dirname, '..', 'public', 'images', 'logo-original.png');

async function removeWhiteBackground() {
    try {
        if (!fs.existsSync(inputPath)) {
            console.error('❌ لم يتم العثور على الصورة في:', inputPath);
            process.exit(1);
        }

        // أخذ نسخة احتياطية من الأصل لو مش موجودة
        if (!fs.existsSync(backupPath)) {
            fs.copyFileSync(inputPath, backupPath);
            console.log('💾 تم حفظ نسخة احتياطية في:', backupPath);
        }

        const { data, info } = await sharp(inputPath)
            .ensureAlpha()
            .raw()
            .toBuffer({ resolveWithObject: true });

        const { width, height, channels } = info; // channels = 4 (RGBA)

        for (let i = 0; i < data.length; i += channels) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            const max = Math.max(r, g, b);
            const min = Math.min(r, g, b);
            const spread = max - min; // تشبع اللون (الأبيض والرمادي الفاتح جداً قريب من 0)

            // لو اللون أبيض نقي أو قريب جداً من الأبيض ومش لون ملون (أزرق/سماوي)
            if (spread < 28 && min > 230) {
                if (min >= 248) {
                    // أبيض نقي -> شفاف تماماً
                    data[i + 3] = 0;
                } else {
                    // حواف ناعمة حول الأبيض (Anti-aliasing) لمنع الهالة البيضاء
                    const alpha = Math.round(((248 - min) / 18) * 255);
                    data[i + 3] = Math.max(0, Math.min(255, alpha));
                }
            }
        }

        await sharp(data, {
            raw: { width, height, channels },
        })
            .png({ compressionLevel: 9 })
            .toFile(inputPath);

        console.log('✅ تم إزالة الخلفية البيضاء بنجاح وحفظ اللوجو كـ PNG شفاف!');
    } catch (err) {
        console.error('❌ خطأ أثناء معالجة اللوجو:', err.message);
        process.exit(1);
    }
}

removeWhiteBackground();