const fs = require('fs');
const dotenv = require('dotenv');
dotenv.config();

const envFile = `
export const environment = {
  production: false,
  apiBase: '${process.env.API_BASE}'
};
`;

fs.writeFileSync('./src/environments/environment.ts', envFile);
console.log('✅ environment.ts generated');
