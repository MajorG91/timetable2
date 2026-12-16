import { renderClock, renderInfo, renderRules } from './render';
import './style.css';
import { getData, getLessonInfo } from './util';
/*import { getRules, renderClock, getInfo } from './render';
import { getData, url, adatok } from './util';

getData(url, getRules);
setInterval(renderClock, 1000);

window.frissit = function frissit() {
  getInfo(adatok);
}*/
let rulesData = null
window.init = async function () {
  rulesData = await getData();
  renderRules(rulesData);
  handleUpdate();
  setInterval(handleUpdate, 60000);
}

init();

window.handleUpdate = function handleUpdate() {
  let selected = document.querySelector('input[name="rules"]:checked').value;
  const rules = rulesData[selected].rules;
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  renderClock(currentTime);
  const info=getLessonInfo(rules, currentTime);
  renderInfo(info);
}