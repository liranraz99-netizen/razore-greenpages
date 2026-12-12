(function(){
  var f=document.getElementById('oblig'),out=document.getElementById('ob-result');
  if(!f||!out){return;}
  function res(title,lines){out.textContent='';var h=document.createElement('h2');h.textContent=title;out.appendChild(h);
    lines.forEach(function(t){var p=document.createElement('p');p.textContent=t;out.appendChild(p);});
    var p2=document.createElement('p');var a=document.createElement('a');a.href='contact.html';a.className='btn btn-primary btn-sm';a.textContent='לבדיקה מלאה של הפרויקט';p2.appendChild(a);out.appendChild(p2);out.focus();}
  var EXTRA='גם אם התקנות הארציות לא מחייבות, התב״ע או מדיניות הרשות יכולות לדרוש בנייה ירוקה (תקנה 6).';
  f.addEventListener('submit',function(e){e.preventDefault();
    var u=document.getElementById('use').value,a=parseFloat(document.getElementById('area').value);
    var needA=['office','commerce','tourism','hospital','clinic','assembly','higher','school','mixed'];
    if(needA.indexOf(u)>=0&&!(a>=0)){res('חסר שטח בנייה',['הזינו את שטח הבנייה הכולל במ״ר.']);document.getElementById('area').focus();return;}
    var r=null;
    switch(u){
      case 'res-high': r=['חייב: כוכב אחד לפחות','לפי התקנות, מבקשות להיתר שהוגשו מ-1.3.2022.'];break;
      case 'res-sat': r=['חייב: כוכב אחד לפחות','בנייה רוויה שאינה רב-קומות, מבקשות להיתר שהוגשו מ-1.9.2023.'];break;
      case 'res-low': r=null;break;
      case 'office': case 'commerce': r=a>5000?['חייב: כוכב אחד לפחות','מעל 5,000 מ״ר, מ-1.3.2022.']:(a>=1000?['חייב: כוכב אחד לפחות','1,000 עד 5,000 מ״ר, מ-1.9.2023.']:null);break;
      case 'tourism': r=a>5000?['חייב: כוכב אחד לפחות','מעל 5,000 מ״ר, מ-1.3.2022.']:(a>=1200?['חייב: כוכב אחד לפחות','1,200 עד 5,000 מ״ר, מ-1.9.2023.']:null);break;
      case 'hospital': r=a>3000?['חייב: כוכב אחד לפחות','מעל 3,000 מ״ר. מועד התחילה לבתי חולים נקבע בתקנה 9(ג): 1.3.2022 או שישה חודשים מהודעת השר על תיקון התקן, לפי המאוחר.']:null;break;
      case 'clinic': case 'assembly': case 'higher': r=a>1000?['חייב: כוכב אחד לפחות','מעל 1,000 מ״ר, מ-1.3.2022.']:null;break;
      case 'assembly-la': r=['לא בטבלת החובה','התקנות מחריגות בניין התקהלות ציבורית שמקימה רשות מקומית מהשורה הזו. בדקו את הוראות התוכנית.'];res(r[0],[r[1],EXTRA]);return;
      case 'school': r=a>1000?['חייב: ניקוד כולל של 40','בית ספר או גן ילדים מעל 1,000 מ״ר, מ-1.3.2022.']:null;break;
      case 'mixed': r=a>=5000?['חייב: כוכב אחד לפחות','בניין מעורב שימושים מהשימושים שבתקנה 2, עם 5,000 מ״ר לפחות במצטבר (תקנה 4). חלק של בית ספר או גן עומד בדרישה שלו.']:['כנראה לא חייב לפי תקנה 4','מתחת ל-5,000 מ״ר במצטבר. אם אחד השימושים לבדו עובר את הסף שלו, הוא חייב.'];break;
    }
    if(r){res(r[0],[r[1],EXTRA]);}else{res('לא חייב לפי התקנות הארציות',['הייעוד והשטח שהזנתם לא מופיעים בטבלת החובה.',EXTRA]);}
  });
})();
