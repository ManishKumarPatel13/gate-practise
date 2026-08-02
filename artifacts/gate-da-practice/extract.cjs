
const fs = require('fs');
const content = fs.readFileSync('src/data/gateQuestions.ts', 'utf8');
const jsonMatch = content.match(/export const papers: Record<number, Paper> = ({[\s\S]*});/);
if (jsonMatch) {
  fs.writeFileSync('scratch_data.json', JSON.stringify(eval('(' + jsonMatch[1] + ')')));
}
