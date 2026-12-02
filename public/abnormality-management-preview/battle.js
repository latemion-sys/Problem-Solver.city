"use strict";
// 새 징후의 카드 및 피해만 연결한다. 합, 손패 추첨과 일반 공격 계산은 본체가 맡는다.
const PreviewBattle=Object.freeze({
 carousel:{card:6,hp:12,cue:"목마가 몸을 뒤로 젖혔다."},
 flyingfish:{card:0,hp:10,cue:"날치가 궤도를 바꾼다.",alternate:true},
 mothwedding:{card:1,mp:12,cue:"나방 떼가 한곳에 모인다."},
 echo:{card:1,mp:12,cue:"머릿속의 울림이 높아진다."},
 greenboots:{card:6,hp:12,cue:"장화의 행진 속도가 빨라진다."},
 knight:{card:1,mp:15,cue:"기사의 검이 한곳으로 모인다."},
 littlered:{card:7,hp:15,cue:"용병이 탄창을 갈아 끼운다."},
 onegram:{card:6,hp:15,cue:"저울이 한쪽으로 기운다."},
 dosan:{card:1,hp:15,cue:"발밑에서 칼날이 솟는다."},
 bluestar:{card:1,mp:18,cue:"푸른 별이 크게 수축한다."},
 nothing:{card:1,hp:35,current:true,cue:"팔이 칼날 모양으로 변한다."},
 sun:{card:1,hp:18,cue:"태양이 구름 뒤에서 모습을 드러낸다."},
 "ruin-snowapple":{card:6,hp:12,cue:"덩굴이 발목을 향해 뻗는다."},
 "ruin-alriune":{card:0,mp:15,cue:"꽃잎이 한데 모인다."},
 "ruin-censored":{card:1,mp:20,cue:"필터 너머 형상이 달라진다."}
});
