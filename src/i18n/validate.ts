import fr from './locales/fr.json';
import en from './locales/en.json';

function getAllKeys(obj: any, prefix = ''): string[] {
  let keys: string[] = [];
  for (const key in obj) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof obj[key] === 'object' && !Array.isArray(obj[key]) && obj[key] !== null) {
      keys = keys.concat(getAllKeys(obj[key], fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys;
}

const frKeys = new Set(getAllKeys(fr));
const enKeys = new Set(getAllKeys(en));

const missingInEn = [...frKeys].filter(k => !enKeys.has(k));
const missingInFr = [...enKeys].filter(k => !frKeys.has(k));

if (missingInEn.length >  0) {
  console.error('❌ Missing translations in EN:');
  missingInEn.forEach(key => console.error(`  - ${key}`));
}

if (missingInFr.length > 0) {
  console.error('❌ Missing translations in FR:');
  missingInFr.forEach(key => console.error(`  - ${key}`));
}

if (missingInEn.length === 0 && missingInFr.length === 0) {
  console.log('✅ All translations are complete and synchronized!');
  console.log(`📊 Total translation keys: ${frKeys.size}`);
} else {
  process.exit(1);
}
