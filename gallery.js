const pairs = [
  ["passport",1366,"Паспорт разбора","По числу дубликатов нельзя объяснить все исключения.","Показываем пустые строки и отдельно указываем, сколько копий исключено или учтено.","Можно сверить знаменатель с исходным файлом, прежде чем обсуждать доли на ревью.","12 строк. При исключении копий пригодны 9, при учёте копий — 11. В обоих случаях одна строка пуста."],
  ["passport",390,"Мобильная сводка","Сводка с пояснениями отодвигала список групп.","Основные показатели и фильтры остаются видимыми. Подробности покрытия раскрываются отдельно.","Список проблем начинается выше. При необходимости можно проверить, как учтены ручные решения.","В Chrome высота паспорта уменьшилась с 415 до 355 px. На 320 px — с 441 до 363 px."],
  ["missing",1366,"Без решения","Пустой список не объяснял, какие строки сюда попадут.","Пояснение отличает отсутствие решения от отсутствия жалобы, проверки разметки и исключения.","Исследователь может отличить пробел в обработке от уже разобранного нейтрального отзыва.","В примере фильтр пуст. Подстановка частичной обработки в браузерном тесте возвращает одну строку без решения."],
  ["check",390,"На проверку","Неоднозначный отзыв легко спутать с исключением.","К причине добавили действие «На проверку» и вертикальную отметку.","Внимание направлено на строки, в которых исследователь может принять решение.","Строка № 13 доступна для редактирования. У исключённых строк такой пометки нет."],
  ["edit",1366,"Правка цитаты","До отправки изменения уже стояло «Вручную».","Отмечаем черновик у изменённой связи и рядом с сохранением. Оставляем видимым выделение в оригинале.","Можно отменить пробную замену, не перепутав её с записанной правкой.","В строке № 7 изменена только привязка статуса. Вторая проблема остаётся за правилами демо."],
  ["edit",390,"Границы выделения","После нажатия «Заменить цитату» выделение исчезало из исходного текста.","Жёлтый маркер сохраняет границы при переходе к другим действиям.","Перед сохранением можно проверить, к какой части фразы относится конкретная проблема.","Выделены 29 символов из 52. Отдельно проверены эмодзи, переносы строк, повтор фразы и граница 120/121."],
  ["question",320,"Фокус и прокрутка","При переходе к вопросу в длинном диалоге сдвигался фон. Часть действий требовала дополнительной прокрутки.","На телефоне прокручивается содержимое карточки. Заголовок и действия видны одновременно.","Можно читать длинную карточку и видеть, что осталось сделать для подтверждения.","К полям перешли клавишей Tab ещё до выбора цитат. Подтверждение заблокировано, причина указана рядом."],
  ["verified",390,"Подтверждение и TXT","На узком экране действия находились в конце длинной карточки. При доработке обнаружили потерю фокуса после сохранения.","После успешного сохранения фокус переходит на доступное следующее действие. Нижняя панель остаётся в окне.","После проверки цитат можно перейти к выгрузке с клавиатуры без повторного поиска кнопки.","На 320 и 390 px проверили переход фокуса после сохранения и подтверждения, а затем сверили вопрос в скачанном TXT."]
];
const find=s=>document.querySelector(s);
const el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n};
let active=matchMedia("(max-width: 600px)").matches?1:0,mode="after";

const select=find("#pair");
const versions={before:"До · 12B.1",after:"После · 12B.2"};
const labels=["Проблема","Решение","Ожидаемая польза","Как проверили"];
function shot(url,title,width,full){
 const f=el("figure"),cap=el("figcaption"),link=el("a"),img=el("img");
 link.href=url;link.target="_blank";link.rel="noopener";
 link.setAttribute("aria-label",title+" · "+width+" px, открыть оригинал в новой вкладке");
 img.src=url;img.alt=title;img.loading=full?"eager":"lazy";
 if(full){
   f.className=width===1366?"wide":"phone";
   link.setAttribute("aria-label",title+" · "+pairs[active][2]+", открыть оригинал в новой вкладке");
   img.width=width;img.height=width===1366?960:844;
   cap.append(el("b",title),el("span","Увеличить ↗"));
 }else cap.textContent=title+" · "+width+" px";
 link.append(cap,img);f.append(link);return f;
}
function render(){
 const [name,width,title,...text]=pairs[active];
 select.selectedIndex=active;
 find("#position").textContent=(active+1)+" из "+pairs.length;
 document.querySelectorAll("[data-mode]").forEach(n=>n.setAttribute("aria-pressed",mode===n.dataset.mode));
 find("#size").textContent=width+" × "+(width===1366?960:844)+" px";
 const notes=labels.map((t,i)=>{
   const section=el("div");section.append(el("h3",t),el("p",text[i]));return section;
 });
 const heading=el("h2",title+" · "+(mode==="both"?"До и после":versions[mode]));
 heading.className="sr";
 find("#notes").replaceChildren(heading,...notes);
 const stage=find("#stage");stage.replaceChildren();
 for(const side of mode==="both"?["before","after"]:[mode]){
  stage.append(shot(side+"/"+name+"-"+width+".png",versions[side],width,true));
  stage.lastElementChild.querySelector("img").alt=title+". "+text[side==="before"?0:1];
 }
}
pairs.forEach((v,i)=>select.append(new Option(v[2],i)));
select.onchange=()=>{active=Number(select.value);render()};
function step(delta){active=(active+delta+pairs.length)%pairs.length;render()}
find("#prev").onclick=()=>step(-1);
find("#next").onclick=()=>step(1);
find("#edit-link").onclick=()=>{active=4;mode="both";render()};
document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{mode=b.dataset.mode;render()});
render();

const series=find("#series");
const collections=[
 ["Публичная версия · 6d9e950",library.published],
 ["Первоначальный интерфейс · a3b7faa",library.previous.filter(([path])=>path.startsWith("previous/before-"))],
 ["Эскизы A, B и дизайн-система",library.concepts],
 ["Рабочее пространство · 12B.1",library.previous.filter(([path])=>!path.startsWith("previous/before-"))],
 ["Восемь пар · 12B.1 и 12B.2",pairs.flatMap(([n,w,t])=>Object.keys(versions).map(s=>[s+"/"+n+"-"+w+".png",versions[s]+" · "+t,w]))],
 ["Остальные экраны · 12B.2",library.final],
];
collections.forEach(([label],i)=>series.append(new Option(label,i)));
function fill(){
 const [,items]=collections[series.selectedIndex];
 find("#extra").replaceChildren(...items.map(([src,title,w])=>shot(src,title,w,false)));
 find("#count").textContent="Изображений в подборке — "+items.length+". Оригиналы открываются в новой вкладке.";
}
series.onchange=fill;
fill();
