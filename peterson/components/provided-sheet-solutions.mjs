// Supplemental answers to user-provided leaves; no edition/part verification.
const answers = new Map([
 [30,{page:30,lesson:16,number:'4*',title:'Подсчёт прямоугольников',lines:['а) 18: 9 прямоугольников с горизонтальными и вертикальными сторонами и 9 наклонных.','б) 19: выбираем пары горизонталей сверху вниз и считаем непрерывные вертикальные границы; 3 + 6 + 3 + 3 + 1 + 3 = 19.']}],
 [34,{page:34,lesson:19,number:'4*',title:'Оси симметрии',lines:['Только горизонтальная ось: 333, 308, 30003, 8080.','Горизонтальная и вертикальная оси: 80808, 8888.','Нет осей симметрии: 5555 — лишнее число.','Считаем по идеальному симметричному начертанию цифр, а не по отдельным пикселям изображения.']}]
]);
export const providedSheetAnswer = page => {
 const answer = answers.get(page);
 return answer ? {...answer, lines:[...answer.lines]} : null;
};
