'use strict';
const byId=id=>document.getElementById(id);
const val=id=>{const n=Number(byId(id)?.value);return Number.isFinite(n)?Math.max(0,n):0};
const yen=n=>Number.isFinite(n)?Math.round(n).toLocaleString('ja-JP')+'円':'—';
const pct=n=>Number.isFinite(n)?n.toFixed(1)+'%':'—';
const set=(id,text)=>{const el=byId(id);if(el)el.textContent=text};
function calculate(){
  // 01 商品利益：販売価格 - 原価 - 送料等 - 販売価格×手数料率
  let p=val('p1'), fee=val('f1')/100, profit=p-val('c1')-val('s1')-p*fee;
  set('r1',yen(profit)); set('r1sub',`手数料 ${yen(p*fee)}`);
  // 02 目標利益から逆算
  fee=val('f2')/100; const denom=1-fee;
  const price=denom>0?(val('c2')+val('s2')+val('g2'))/denom:NaN;
  set('r2',yen(price)); set('r2sub',Number.isFinite(price)?'目標利益を確保する最低価格の目安':'手数料率を100%未満にしてください');
  // 03 利益率
  p=val('p3'); profit=p-val('c3')-val('s3')-p*val('f3')/100;
  set('r3',p>0?pct(profit/p*100):'—'); set('r3sub',`利益 ${yen(profit)}`);
  // 04 損益分岐点
  const contribution=val('p4')-val('v4');
  const breakeven=contribution>0?Math.ceil(val('k4')/contribution):NaN;
  set('r4',Number.isFinite(breakeven)?breakeven.toLocaleString('ja-JP')+'個':'算出できません');
  set('r4sub',contribution>0?`1個あたり限界利益 ${yen(contribution)}`:'販売価格が変動費を上回る必要があります');
  // 05 値引き
  const discounted=val('p5')*(1-val('d5')/100);
  profit=discounted-val('c5')-discounted*val('f5')/100;
  set('r5',yen(profit)); set('r5sub',`値引き後価格 ${yen(discounted)}`);
  // 06 セット販売
  p=val('p6'); profit=p-val('c6')-val('s6')-p*val('f6')/100;
  set('r6',yen(profit)); set('r6sub',`セット手数料 ${yen(p*val('f6')/100)}`);
  // 07 送料込み
  p=val('p7'); profit=p-val('c7')-val('s7')-p*val('f7')/100;
  set('r7',yen(profit)); set('r7sub','送料を販売者負担として計算');
  // 08 月間利益
  const monthly=(val('p8')-val('v8'))*val('n8')-val('k8');
  set('r8',yen(monthly)); set('r8sub',`月間売上 ${yen(val('p8')*val('n8'))}`);
}
document.addEventListener('input',e=>{if(e.target.matches('input'))calculate()});
document.addEventListener('DOMContentLoaded',()=>{const y=byId('year');if(y)y.textContent=new Date().getFullYear();calculate()});
