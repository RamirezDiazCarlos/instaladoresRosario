import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const instaladores = JSON.parse(readFileSync(join(__dirname, '../src/data/instaladores.json'), 'utf-8'));

const HOST = 'instaladoresrosario.com.ar';
const KEY = '0beff9bc7e84a82ff1ab393df8f22f51';
const BASE_URL = `https://${HOST}`;

const ZONE_SLUGS = ['funes', 'roldan', 'granadero-baigorria', 'capitan-bermudez', 'fray-luis-beltran'];

const urls = [
  `${BASE_URL}/`,
  `${BASE_URL}/politica-de-privacidad`,
  ...instaladores.map(g => `${BASE_URL}/${g.slug}`),
  ...ZONE_SLUGS.map(slug => `${BASE_URL}/zona/${slug}`),
];

const body = JSON.stringify({
  host: HOST,
  key: KEY,
  keyLocation: `${BASE_URL}/${KEY}.txt`,
  urlList: urls,
});

console.log(`Enviando ${urls.length} URLs a IndexNow...`);
urls.forEach(u => console.log(' -', u));

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body,
});

console.log(`\nRespuesta: HTTP ${res.status}`);
if (res.status === 200) {
  console.log('OK — URLs enviadas correctamente.');
} else {
  const text = await res.text();
  console.log('Respuesta:', text);
}
