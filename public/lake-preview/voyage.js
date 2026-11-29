/* Adapted from Great-Lake-Napolitan at 8122c7c.
   The original lake data, navigation branches and SVG themes run inside this scene. */
window.OfficeLake = (()=>{
 'use strict';
 const lakes = [{"id":1,"name":"붉은 호수","description":"물이 붉게 일렁인다. 배 밑으로 붉은 것이 지나간다. 한참을 보아도 끝이 없다.","law":"입을 벌리면 피를 주고, 입을 다문 채 배를 감싸면 물을 준다. 꼬리를 흔들면 인사하지 않고 떠난다.","hints":["붉은 아이는 입맛이 둘이라네. 보내는 길엔 인사가 없어야 하네."],"rumors":["벌린 입엔 피, 다문 입엔 물. 흔드는 꼬리엔 인사 없이."],"hex":"#b84652","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"눈앞이 온통 붉은 비늘이다. 입이 벌어진다.","choices":[{"text":"핏방울을 입에 떨어뜨린다","result":"→ 그것이 물속으로 내려간다. “붉은 꼬리가 흔들린다. 그 너머로 다른 물빛이 보인다.”로.","pass":false,"death":false,"targets":[3]},{"text":"물을 떠서 입에 붓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"눈앞이 온통 붉은 비늘이다. 입이 닫힌다. 몸통이 뱃전을 감싼다.","choices":[{"text":"물을 떠서 입에 붓는다","result":"→ 몸통이 풀린다. “붉은 꼬리가 흔들린다. 그 너머로 다른 물빛이 보인다.”로.","pass":false,"death":false,"targets":[3]},{"text":"핏방울을 입에 떨어뜨린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"같이 탄 선원이 손끝을 베려 한다. 붉은 것의 입은 닫혀 있고, 몸통이 뱃전을 감싼다.","choices":[{"text":"선원을 말리고 물을 떠서 입에 붓는다","result":"→ 몸통이 풀린다. “붉은 꼬리가 흔들린다. 그 너머로 다른 물빛이 보인다.”로.","pass":false,"death":false,"targets":[3]},{"text":"선원이 피를 떨어뜨리게 둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선원을 말리고 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"붉은 꼬리가 흔들린다. 그 너머로 다른 물빛이 보인다.","choices":[{"text":"꼬리 너머로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"꼬리를 향해 손을 흔든다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"꼬리가 멎기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":2,"name":"불꽃 호수","description":"물이 다홍빛으로 일렁인다. 물 위로 불꽃이 솟는다. 불꽃이 가까운데 뜨겁지 않게 느껴진다.","law":"불꽃이 높을 때는 멈추고, 낮아졌을 때 젓는다.","hints":["춤추는 이가 키를 낮추거든 그제야 지나가세."],"rumors":["높은 불엔 멈춤, 낮은 불엔 노."],"hex":"#dd764e","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"불꽃이 사람 키만큼 솟아 있다. 사이에 틈이 보인다. 배가 지나갈 만하다.","choices":[{"text":"노를 거두고 기다린다","result":"→ 불꽃이 낮아지기 시작한다. “불꽃이 수면에 낮게 누웠다. 앞쪽 물이 트였다.”로.","pass":false,"death":false,"targets":[1]},{"text":"보이는 틈으로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"불꽃에 물을 끼얹는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"불꽃이 수면에 낮게 누웠다. 앞쪽 물이 트였다.","choices":[{"text":"보이는 틈으로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"노를 거두고 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"누운 불꽃에 노를 대 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"불꽃이 다시 솟는다. 같이 탄 선원이 노를 집는다.","choices":[{"text":"선원을 말리고 기다린다","result":"→ 불꽃이 낮아지기 시작한다. “불꽃이 수면에 낮게 누웠다. 앞쪽 물이 트였다.”로.","pass":false,"death":false,"targets":[1]},{"text":"함께 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선원과 노를 두고 실랑이한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":3,"name":"묵빛 호수","description":"물이 검다. 물속에도 검은 것들이 떠 있다. 배가 들어서자 그것들이 배를 향해 쏠린다.","law":"검은 것이 움직이면 배를 멈춘다. 검은 것이 멈추면 젓는다.","hints":["어둠이 걸을 땐 이쪽이 숨이 되게."],"rumors":["움직이면 멈춤, 멈추면 사이로."],"hex":"#222c35","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"검은 것들이 배 밑을 지난다. 뱃전을 두드리는 간격이 일정하다.","choices":[{"text":"노를 멈추고 숨을 죽인다","result":"→ 그것들이 천천히 지나간다. “검은 것들이 멎었다. 물만 흔들린다.”로.","pass":false,"death":false,"targets":[2]},{"text":"박자에 맞춰 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노 끝으로 그것들을 밀어낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"검은 것들이 뱃머리 앞에 모여 있다. 멎은 것 같은데 조금씩 움직인다.","choices":[{"text":"노를 멈추고 숨을 죽인다","result":"→ 움직임이 잦아들다 멎는다. “검은 것들이 멎었다. 물만 흔들린다.”로.","pass":false,"death":false,"targets":[2]},{"text":"박자에 맞춰 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노 끝으로 그것들을 밀어낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"검은 것들이 멎었다. 물만 흔들린다.","choices":[{"text":"검은 것들 사이로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노 끝으로 그것들을 밀어낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":4,"name":"우윳빛 호수","description":"물이 온통 우윳빛이다. 앞쪽에 흰 모래톱이 길게 누워 있다. 갈매기들이 그 위에 앉아 있다. 물들이 모래톱 가장자리에 닿지 않고 비켜 간다.","law":"하얀 모래톱에는 배를 대거나 올라서지 않는다. 갈매기가 날아오르면 모래톱에서 곧바로 멀어진다.","hints":["흰 등은 쉴 데가 아니라네. 날개가 흩어지거든 먼저 떠나게."],"rumors":["모래톱엔 내리지 않기. 날아오르면 멀어지기. 쉬어 가지 않기."],"hex":"#e7e2cc","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"갈매기들이 일제히 날아오른다. 모래톱이 이쪽으로 밀려온다.","choices":[{"text":"모래톱에서 멀어지도록 젓는다","result":"→ 모래톱이 따라오다 멎는다. “갈매기들이 다시 내려앉았다. 모래톱이 조용하다. 한 번 쉬어 갈 만하다.”로.","pass":false,"death":false,"targets":[1]},{"text":"모래톱에 배를 댄다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 거두고 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"갈매기들이 다시 내려앉았다. 모래톱이 조용하다. 한 번 쉬어 갈 만하다.","choices":[{"text":"모래톱에서 멀어지도록 젓는다","result":"→ “모래톱이 뒤로 멀어진다. 갈매기 소리도 멀어진다. 우윳빛 물 너머로 다른 물빛이 보인다.”로.","pass":false,"death":false,"targets":[3]},{"text":"모래톱에 배를 댄다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 거두고 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"같이 탄 선원이 모래톱을 가리킨다. ‘저기서 좀 쉬자.’","choices":[{"text":"선원을 말리고 모래톱에서 멀어지도록 젓는다","result":"→ “모래톱이 뒤로 멀어진다. 갈매기 소리도 멀어진다. 우윳빛 물 너머로 다른 물빛이 보인다.”로.","pass":false,"death":false,"targets":[3]},{"text":"모래톱에 배를 댄다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 거두고 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"모래톱이 뒤로 멀어진다. 갈매기 소리도 멀어진다. 우윳빛 물 너머로 다른 물빛이 보인다.","choices":[{"text":"젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]}]}]},{"id":5,"name":"안개 호수","description":"물이 하얗게 흐려졌다. 안개 속 멀리 배 그림자가 몇 척 떠 있다. 어느 배가 움직이는지 모르겠다.","law":"안개 너머에 무엇이 보이든 가지 않고 멀리 돌아간다. 이 호수에선 실제하는 사람들 따위는 존재하지 않는다.","hints":["흰 장막 안쪽엔 반가운 이가 없다네. 길이 빌 때까지 둘러 가세."],"rumors":["무엇이 보여도 멀리 돌기. 부르지 말기. 안개뿐이면 앞으로."],"hex":"#c3c8c4","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"앞쪽 안개 사이로 큰 배가 떠 있다. 갑판에 불은 다 켜져 있지만 사람은 보이지 않는다.","choices":[{"text":"앞을 향해 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"무시하고 멀리 돌아간다","result":"→ 이 장면을 제외한 랜덤한 하나의 장면 등장.(비슷한 선택지가 나올수록 \"앞쪽에는 배 대신 안개뿐이다. 앞쪽 물길이 갈라지는 게 보인다.\" 장면 나올 확률 증가)","pass":false,"death":false,"targets":[3]},{"text":"기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"소리쳐 부른다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"앞쪽 안개 너머 불 켜진 배에서 음악이 흘러나온다. 웃음소리도 들리지만 아무도 보이지 않는다.","choices":[{"text":"앞을 향해 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"무시하고 멀리 돌아간다","result":"→ 이 장면을 제외한 랜덤한 하나의 장면 등장.(비슷한 선택지가 나올수록 \"앞쪽에는 배 대신 안개뿐이다. 앞쪽 물길이 갈라지는 게 보인다.\" 장면 나올 확률 증가)","pass":false,"death":false,"targets":[3]},{"text":"기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"소리쳐 부른다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"앞쪽 어딘가 가까운 배에서 누가 손을 흔든다. 마치 인사해주기를 바라는 것처럼.","choices":[{"text":"앞을 향해 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"무시하고 멀리 돌아간다","result":"→ 이 장면을 제외한 랜덤한 하나의 장면 등장.(비슷한 선택지가 나올수록 \"앞쪽에는 배 대신 안개뿐이다. 앞쪽 물길이 갈라지는 게 보인다.\" 장면 나올 확률 증가)","pass":false,"death":false,"targets":[3]},{"text":"기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"소리쳐 부른다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"앞쪽에는 배 대신 안개뿐이다. 앞쪽 물길이 갈라지는 게 보인다.","choices":[{"text":"앞을 향해 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"무시하고 멀리 돌아간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"소리쳐 부른다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":6,"name":"빛나는 호수","description":"물이 바닥까지 빛난다. 쓰던 노 하나가 없어져 있다. 끝이 {끝} 노다. 손잡이에 {천} 천이 감겨 있다. 사라진 노를 대신하듯 여러 노가 떠오른다.","law":"빠뜨린 노의 생김새를 기억해 두었다가, 같은 노만 건진다. 끝과 손잡이가 모두 같아야 한다. 다른 노는 건드리지 않고 밀어내지도 않으며, 가라앉는 노는 절대 건드리지 않는다. 돌아온 노로 젓는다.","hints":["맑은 물은 닮은 것을 여럿 돌려준다네. 끝까지 보고 제 것만 데려가게."],"rumors":["끝도 천도 같은 노만. 손잡이만 보이면 손대지 않기. 돌아온 노로."],"hex":"#b8e4da","randomRules":"· {끝}: 갈라진 / 깨진 / 둥글게 닳은 / 멀쩡한 중 하나.\n· {다른 끝}: {끝}을 뺀 나머지 중 하나.\n· {천}: 검은 / 붉은 / 흰 / 푸른 중 하나.\n· {손잡이 천}: 장면이 나올 때마다 {천}과 {천}이 아닌 것 중 하나로 새로 정한다. 같은 천이 보여도 끝은 아직 안 보이니 정답은 여전히 기다리는 것이다.\n· \"노 두 개\" 장면에서 두 노를 말하는 순서는 매번 섞는다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"끝이 {끝} 노 하나가 뱃전에 닿는다. 손잡이에는 천이 없다.","choices":[{"text":"건드리지 않고 기다린다","result":"→ 노가 천천히 가라앉는다. “노 두 개가 나란히 떠온다. 끝이 {끝} 노와 끝이 {다른 끝} 노다. 손잡이에는 둘 다 {천} 천이 감겨 있다.”로.","pass":false,"death":false,"targets":[3]},{"text":"건져 올린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"밀어서 멀리 보낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"손잡이 하나가 물 위로 올라온다. {손잡이 천} 천이 감겨 있다. 노 끝은 아직 보이지 않는다.","choices":[{"text":"건드리지 않고 기다린다","result":"→ “노 두 개가 나란히 떠온다. 끝이 {끝} 노와 끝이 {다른 끝} 노다. 손잡이에는 둘 다 {천} 천이 감겨 있다.”로.","pass":false,"death":false,"targets":[3]},{"text":"건져 올린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"밀어서 멀리 보낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"같이 탄 선원이 뱃전 너머로 손을 뻗는다.","choices":[{"text":"선원의 손을 막고 기다린다","result":"→ “노 두 개가 나란히 떠온다. 끝이 {끝} 노와 끝이 {다른 끝} 노다. 손잡이에는 둘 다 {천} 천이 감겨 있다.”로.","pass":false,"death":false,"targets":[3]},{"text":"선원이 건지게 둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선원 대신 밀어서 멀리 보낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"노 두 개가 나란히 떠온다. 끝이 {끝} 노와 끝이 {다른 끝} 노다. 손잡이에는 둘 다 {천} 천이 감겨 있다.","choices":[{"text":"끝이 {끝} 노를 건진다","result":"→ 손에 익은 손잡이가 올라온다. 다른 노들이 가라앉는다. “노가 손에 돌아왔다. 가라앉는 노들 사이로 앞쪽 물빛이 갈라진다.”로.","pass":false,"death":false,"targets":[4]},{"text":"끝이 {다른 끝} 노를 건진다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"두 개를 모두 건진다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"둘 다 두고 더 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"노가 손에 돌아왔다. 가라앉는 노들 사이로 앞쪽 물빛이 갈라진다.","choices":[{"text":"돌아온 노로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"돌아온 노는 내려 두고 다른 노로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"가라앉는 노 하나를 마저 건진다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":7,"name":"핏빛 호수","description":"물이 핏빛으로 끈적이고 비릿한 냄새가 난다. 물속에 붉은 나무들이 서 있다. 가지에는 열매가 꼬리를 위로 한 채 매달려 있다.","law":"붉은 나무에 매달린 열매(물고기)는 떼어 내지 않는다. 배에 떨어지거나 선원이 가져온 열매는 빈 가지에 다시 건다. 물에 풀어 주거나 배에 둔 채 떠나면 안 된다. 모두 제자리로 돌아가면 나무 사이로 떠난다.","hints":["붉은 가지의 것은 제 자리를 안다네. 떨어진 것은 집을 찾아 주게."],"rumors":["달린 열매는 그대로, 떨어진 열매는 빈 가지에. 물에도 배에도 두지 않기."],"hex":"#a62942","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"가지에 달린 열매들이 일제히 흔들린다. 아가미가 벌름거린다.","choices":[{"text":"건드리지 않고 지켜본다","result":"→ 열매 하나가 가지에서 떨어진다. “열매 하나가 배 안으로 튄다. 아가미가 마구 버둥거린다. 위쪽 가지 하나가 비어 흔들린다.”로.","pass":false,"death":false,"targets":[1]},{"text":"빈 가지에 걸어 둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"아가미를 들여다본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"열매 하나가 배 안으로 튄다. 아가미가 마구 버둥거린다. 위쪽 가지 하나가 비어 흔들린다.","choices":[{"text":"건드리지 않고 지켜본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"빈 가지에 걸어 둔다","result":"→ “열매들이 모두 가지에 매달려 있다. 앞쪽 나무 사이가 비었다.”로.","pass":false,"death":false,"targets":[3]},{"text":"아가미를 들여다본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"같이 탄 선원이 열매 하나를 품에 안고 온다. 바로 위 가지 하나가 비어 흔들린다.","choices":[{"text":"선원에게서 열매를 받아 빈 가지에 걸어 준다","result":"→ 열매가 가지에 매달려 잠잠해진다. “열매들이 모두 가지에 매달려 있다. 앞쪽 나무 사이가 비었다.”로.","pass":false,"death":false,"targets":[3]},{"text":"건드리지 않고 지켜본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"열매를 물에 놓아 준다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"아가미를 들여다본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"열매들이 모두 가지에 매달려 있다. 앞쪽 나무 사이가 비었다.","choices":[{"text":"나무 사이로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"열매 하나를 따서 배에 싣는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"열매들이 잠잠해질 때까지 지켜본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":8,"name":"","description":"물빛이 없다. 아무것도 없다. 배에 달아둔 불빛만이 희미하게 일렁인다.","law":"21-08번 호수는 없다. 소리 내어 말하지 않고, 묻지 않는다. 번호도 표시도 남기지 않는다. 등불은 들지도 끄지도 더 달지도 않고 그 자리에 둔 채, 비어 있는 어둠은 밝히지 않고 그대로 두고 나아간다.","hints":["없는 물에선 불도 입도 그대로 두게. 엄지만 남거든 노를 잡게."],"rumors":["입은 닫고, 등불은 그대로. 네 번 머물고 노."],"hex":"#111620","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"등불 빛만 존재한다.","choices":[{"text":"등불을 그대로 지키며 기다린다.","result":"→ “등불 빛만 존재한다.” 다시 반복. 정확히 4번 정지한 후 “젓는다” 선택해야 통과, \"뱃머리가 다른 물 위로 넘어가자 누군가 고개를 젓는다. 그런 호수는 없잖아.\"로 장면이 바뀌며 통과. 그 외는 전부 즉사.","pass":false,"death":false,"targets":[0]},{"text":"등불 빛에 의지하며 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"등불을 끈다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"입을 열어 말한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":9,"name":"풀빛 호수","description":"물이 풀빛이다. 호수 한가운데에 암초가 솟아 길을 막고 있다. 암초 위에는 아주 커다란 청기와 백기가 서 있다. 우리 배에도 작은 청기와 백기가 한 자루씩 놓여 있다. 두 깃발 모두 올라가 있다.","law":"호수 한가운데에 지나갈 수 없게 암초가 떠 있고 그 중앙에는 아주 커다란 청기와 백기가 있다. 둘 다 깃발이 내려갔을 때에만 암초도 가라앉는다.","hints":["바위 위 두 머리는 말끝을 따라 눕는다네."],"rumors":["시키는 깃발만. ‘말고’ 앞은 그대로. 둘 다 누우면 그대로 노."],"hex":"#b28a51","randomRules":"· 우리 배에도 작은 청기와 백기가 한 자루씩 있다. 우리가 든 깃발대로 암초의 깃발이 같이 움직인다. 처음에는 두 깃발 모두 올라가 있다.\n· {청}, {백}: 기록해 두는 값이다. 올림 / 내림 중 하나이고, 처음에는 둘 다 올림이다.\n· 명령은 암초에서 울리는 소리가 내린다. 시킨 대로만 한다. “~하지 말고”가 붙은 앞쪽 깃발에는 손대지 않는다.\n· {N}: 3 / 4 중 하나. 마지막 장면 전까지 따라야 하는 명령 장면 수다. 입장할 때 정하고 화면에는 드러내지 않는다. 마지막 장면까지 합쳐 4턴 또는 5턴이다.\n· {명령}은 아래 다섯 가지 중 하나다. 명령 장면마다 지금 상태에서 가능한 것으로 정한다.\n\n“{X}기 내려.” — X가 올림일 때만 나온다. X를 내린다.\n“{X}기 올려.” — X가 내림일 때만 나온다. X를 올린다.\n“{X}기 내리지 말고 {Y}기 내려.” — Y가 올림일 때만 나온다. X는 그대로 두고 Y를 내린다.\n“{X}기 올리지 말고 {Y}기 올려.” — Y가 내림일 때만 나온다. X는 그대로 두고 Y를 올린다.\n“청기 백기 모두 내려.” — 마지막 장면용이다. 둘 다 내린다.\n· 마지막 명령 장면({N}번째)은 명령을 따르면 두 깃발이 모두 내림이 되는 명령이다. 둘 다 올림이면 5번, 하나만 올림이면 그 깃발에 맞는 1번 또는 3번이다. 그 전의 장면에서는 두 깃발이 모두 내림이 되는 명령은 나오지 않는다. 한 호수에서 3번이나 4번(“~하지 말고”)이 한 번 이상 나온다.\n· {소리 묘사}: “암초에서 낮은 소리가 울린다.” / “암초 쪽에서 물을 건너 소리가 온다.” / “암초 한가운데서 소리가 퍼진다.” 중 하나. 장면이 나올 때마다 새로 정한다.\n(예시) {N}=3 → “청기 내리지 말고 백기 내려.”(청 올림, 백 내림) → “청기 올리지 말고 백기 올려.”(청 올림, 백 올림) → “청기 백기 모두 내려.”(둘 다 내림) → 마지막 장면.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"{소리 묘사} ‘{명령}’ 암초의 청기는 {청}, 백기는 {백} 있다.","choices":[{"text":"시킨 깃발만 시킨 대로 올리거나 내린다","result":"→ 정답. 아래 표에 맞는 선택지가 이 자리에 들어간다.","pass":false,"death":false,"targets":[]}]},{"text":"암초의 두 깃발이 모두 내려갔다. 암초가 천천히 가라앉는다. 앞쪽 물빛이 다르다.","choices":[{"text":"그대로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"깃발을 다시 올린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"암초 쪽으로 저어 간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"젓기를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":10,"name":"둥근 호수","description":"청동빛 물이 둥글게 일렁인다. 물에 구멍이 하나 생긴다. 구멍 안쪽은 물빛이 없다. 그보다 배에 가까운 곳에 또 하나가 생긴다. 구멍 사이의 간격이 점점 좁아진다.","law":"구멍이 생기는 간격은 배에 가까울수록 좁아진다. 가까운 구멍들은 곧 서로 붙으니 그 사이로 지나가지 않고, 먼저 생긴 구멍들 사이의 넓은 물길로 나아간다. 구멍이 붙는 것을 기다리지 않는다.","hints":["가까운 둥지는 서로를 부른다네. 너른 틈은 먼 데 있다네."],"rumors":["가까운 구멍 사이는 금물. 먼 구멍 사이 넓은 길로. 기다리지 않기."],"hex":"#7aa9b7","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"구멍 셋이 한 줄로 생긴다. 먼 두 구멍 사이는 넓다. 가까운 두 구멍 사이는 배가 겨우 지날 만하다.","choices":[{"text":"먼 두 구멍 사이로 나아간다","result":"→ “구멍들이 배 뒤에 남았다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[3]},{"text":"가까운 두 구멍 사이로 나아간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"구멍이 더 생기는지 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"같이 탄 선원이 가까운 구멍 둘을 가리킨다. 먼 구멍 둘은 서로 떨어져 있다.","choices":[{"text":"선원을 말리고 먼 두 구멍 사이로 나아간다","result":"→ “구멍들이 배 뒤에 남았다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[3]},{"text":"선원이 가리킨 곳으로 나아간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선원이 가리킨 구멍에 노를 담가 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"어느 쪽이 맞는지 선원과 따진다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"뱃머리 앞의 구멍 둘이 서로 붙는다. 붙은 자리가 천천히 넓어진다. 먼 구멍 둘은 아직 떨어져 있다.","choices":[{"text":"뱃머리를 돌려 먼 두 구멍 사이로 나아간다","result":"→ “구멍들이 배 뒤에 남았다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[3]},{"text":"붙은 구멍 가장자리를 따라 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 거두고 구멍이 닫히기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"구멍들이 배 뒤에 남았다. 앞쪽 물빛이 다르다.","choices":[{"text":"앞쪽으로 노를 저어 나아간다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"뒤에 남은 구멍을 들여다보러 돌아간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 멈추고 물빛을 살핀다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":11,"name":"바람 호수","description":"레몬빛 물 너머로 돛이 저절로 펴진다. 바람이 어느 쪽에서 부는지 알 수 없다.","law":"소리 없는 돌풍이 지나갈 때마다 돛을 한 칸씩 접어 두 칸을 접는다. 노랫소리가 섞인 돌풍은 세지 않고 돛을 그대로 둔다. 돛이 두 칸 접힌 채 바람이 멎으면 노를 젓는다.","hints":["말없는 숨은 세고 노래 섞인 숨은 흘려 두게."],"rumors":["소리 없는 바람에 한 칸, 노래 섞인 바람은 셈 밖. 두 칸에 바람이 멎으면 노."],"hex":"#eeaec1","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"돌풍이 지나간다. 돛이 크게 부푼다. 바람소리뿐이다. 돛은 활짝 펴져 있다.","choices":[{"text":"돛을 한 칸 접는다","result":"→ 돛이 한 칸 접힌다. “돌풍이 또 지나간다. 이번에는 노랫소리가 섞여 있다. 돛은 한 칸 접혀 있다.”로.","pass":false,"death":false,"targets":[1]},{"text":"돛을 그대로 둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"돛을 활짝 편 채 노를 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"돌풍이 또 지나간다. 이번에는 노랫소리가 섞여 있다. 돛은 한 칸 접혀 있다.","choices":[{"text":"돛을 그대로 둔다","result":"→ 노랫소리가 멀어진다. “돌풍이 한 번 더 지나간다. 바람소리뿐이다. 돛은 한 칸 접혀 있다.”로.","pass":false,"death":false,"targets":[3]},{"text":"돛을 한 칸 더 접는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노랫소리를 따라 돛을 펼친다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"같이 탄 선원이 노랫소리가 섞인 돌풍을 올려다보며 돛줄을 감으려 한다. 돛은 한 칸 접혀 있다.","choices":[{"text":"선원의 손을 막고 돛줄을 그대로 둔다","result":"→ 선원이 제 손을 내려다본다. “돌풍이 한 번 더 지나간다. 바람소리뿐이다. 돛은 한 칸 접혀 있다.”로.","pass":false,"death":false,"targets":[3]},{"text":"선원이 감게 둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선원과 함께 노랫소리를 따라 돛을 편다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선원과 돛줄을 두고 실랑이한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"돌풍이 한 번 더 지나간다. 바람소리뿐이다. 돛은 한 칸 접혀 있다.","choices":[{"text":"돛을 한 칸 더 접는다","result":"→ 바람이 잦아든다. “바람이 멎는다. 돛이 두 칸 접힌 채 늘어진다. 물도 바람도 조용하다.”로.","pass":false,"death":false,"targets":[4]},{"text":"돛을 그대로 둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"돛을 모두 접는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"바람이 멎는다. 돛이 두 칸 접힌 채 늘어진다. 물도 바람도 조용하다.","choices":[{"text":"노를 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"돛을 마저 접고 쉰다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"바람이 다시 불기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":12,"name":"파도 호수","description":"사방이 온통 벽청빛 파도로 일렁인다. 앞쪽에 유독 커다란 파도가 하나 솟아 있다. 그것은 무너지지 않는다.","law":"무너지지 않는 파도는 한 사람이 계속 바라보게 한다. 바라보는 사람은 바꾸지 않고, 나머지는 파도를 보지 않는다. 다른 물빛으로 넘어갈 때까지 눈을 떼지 않는다.","hints":["서 있는 물은 눈 하나에 붙들려 있다네."],"rumors":["한 사람, 한 눈. 바꾸지 않기. 넘어갈 때까지."],"hex":"#759abf","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"파도 꼭대기에서 물이 떨어진다. 곧 무너질 것 같다.","choices":[{"text":"선원 한 사람에게 파도를 계속 바라보게 한다","result":"→ 선원이 파도 쪽으로 몸을 돌린다. 첫 번째라면 “파도 꼭대기에서 물이 떨어진다. 곧 무너질 것 같다.”로 다시. 두 번째라면 “파도가 배 뒤에 남았다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[0,4]},{"text":"모두 고개를 숙이고 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"무너지기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"파도는 무너지지 않고 그대로 서 있다. 바람이 불어도 모양이 변하지 않는다.","choices":[{"text":"선원 한 사람에게 파도를 계속 바라보게 한다","result":"→ 선원이 파도 쪽으로 몸을 돌린다. “배가 파도 옆을 지난다. 바라보던 선원이 눈을 비빈다.”로.","pass":false,"death":false,"targets":[2]},{"text":"모두 파도를 바라보며 배를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"모두 고개를 숙이고 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"배가 파도 옆을 지난다. 바라보던 선원이 눈을 비빈다.","choices":[{"text":"선원에게 파도를 계속 바라보게 한다","result":"→ “파도가 배 뒤에 있다. 선원이 뒤로 몸을 돌린다.”로.","pass":false,"death":false,"targets":[3]},{"text":"다른 선원과 교대하게 한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"내가 대신 파도를 바라본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"배를 멈추고 선원이 숨을 고르게 한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"파도가 배 뒤에 있다. 선원이 뒤로 몸을 돌린다.","choices":[{"text":"선원에게 파도를 계속 바라보게 한다","result":"→ “파도가 배 뒤에 남았다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[4]},{"text":"선원에게 앞을 보라고 한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선원 곁에서 함께 뒤를 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃머리를 돌려 파도를 앞에 둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"파도가 배 뒤에 남았다. 앞쪽 물빛이 다르다.","choices":[{"text":"선원이 파도를 계속 보는 채로 다른 물로 넘어간다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"선원에게 이제 앞을 보라고 한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"넘어가기 전에 노를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":13,"name":"떠다니는 호수","description":"나뭇가지와 나뭇잎이 수면을 온통 덮었다. 끝이 갈라진 가지 하나가 뱃전을 스치며 뒤로 흘러간다.","law":"지나간 가지가 앞에서 다시 나타날 때마다 뱃머리를 돌린다. 두 번 돌리면 잎이 성기어진다. 그대로 가면 빠져나갈 수 없다. 잎이 성기어진 뒤에는 다시 돌리지 않는다.","hints":["다시 만난 낯은 길을 잃었다는 뜻이라네."],"rumors":["지난 가지가 앞에 오면 뱃머리 돌리기, 두 번까지. 성기면 그대로."],"hex":"#8c9b78","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"끝이 갈라진 가지가 앞쪽에서 떠밀려온다. 물살은 여전히 앞쪽으로 흐른다.","choices":[{"text":"뱃머리를 돌린다","result":"→ 뱃머리가 돌아간다. 첫 번째라면 “끝이 갈라진 가지가 앞쪽에서 떠밀려온다. 물살은 여전히 앞쪽으로 흐른다.”로 다시, 또는 “같이 탄 선원이 노를 쉬지 않는다. 앞쪽 잎 더미 사이로 끝이 갈라진 가지가 떠내려온다.”로. 두 번째라면 “잎이 성기어진다. 뱃전에서 한 장씩 떨어져 나간다.”로.","pass":false,"death":false,"targets":[0,1,2]},{"text":"앞으로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 멈추고 가지를 지켜본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"같이 탄 선원이 노를 쉬지 않는다. 앞쪽 잎 더미 사이로 끝이 갈라진 가지가 떠내려온다.","choices":[{"text":"선원의 노를 붙잡고 뱃머리를 돌린다","result":"→ 뱃머리가 돌아간다. 첫 번째라면 “끝이 갈라진 가지가 앞쪽에서 떠밀려온다. 물살은 여전히 앞쪽으로 흐른다.”로. 두 번째라면 “잎이 성기어진다. 뱃전에서 한 장씩 떨어져 나간다.”로.","pass":false,"death":false,"targets":[0,2]},{"text":"선원과 함께 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선원에게 가지를 가리켜 보인다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"잎이 성기어진다. 뱃전에서 한 장씩 떨어져 나간다.","choices":[{"text":"젓는다","result":"→ “가지가 보이지 않는다. 잎이 걷힌 자리에 청자빛 물이 드러난다.”로.","pass":false,"death":false,"targets":[3]},{"text":"다시 뱃머리를 돌린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"잎이 다 떨어질 때까지 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"가지가 보이지 않는다. 잎이 걷힌 자리에 청자빛 물이 드러난다.","choices":[{"text":"젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"다시 뱃머리를 돌린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"떨어진 잎 하나를 주워 든다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":14,"name":"옥빛 호수","description":"물이 옥빛으로 일렁인다. 물 가운데에 문 하나가 덩그러니 놓여 있다. 안쪽에서 어떤 소리가 들려온다.","law":"파도 소리가 들려올 경우엔 문을 두드린다. 2번 두드려야만 문을 열고 통과할 수 있게 된다. 2번 두드리지 않거나 파도 소리가 아닌 다른 소리가 들려올 경우에 문을 열 경우 즉사한다. 문고리가 덜그럭거리며 흔들릴 경우 기다린다.","hints":["닫힌 집에서 바다가 부르거든 손으로 답하게. 고리가 떨 땐 손을 쉬게."],"rumors":["파도 소리엔 두드림, 다른 소리엔 손 떼기, 떠는 고리엔 기다림. 두 번 두드린 뒤에 문."],"hex":"#9fa6b0","randomRules":"· {두드림}: 기록해 두는 값이다. 처음에는 0이고, 파도 소리 장면에서 문을 두드릴 때마다 1씩 오른다. 화면에는 드러내지 않는다.\n· {다른 소리}: 북소리 / 노랫소리 / 쇠 긁는 소리 중 하나. 다른 소리 장면이 나올 때마다 새로 정한다. 바로 앞 장면과 같은 소리는 나오지 않는다.\n· {M}: 1 / 2 중 하나. 한 호수에서 나오는 다른 소리 장면의 수다. 입장할 때 정하고 화면에는 드러내지 않는다.\n· 파도 소리 장면은 한 호수에서 정확히 두 번 나온다. 문고리 장면은 정확히 한 번 나온다.\n· 장면 순서: 두 번째 파도 소리 장면이 반드시 마지막 장면 직전이다. 첫 번째 파도 소리 장면, 다른 소리 장면, 문고리 장면은 그 앞에서 순서가 섞인다. 두 파도 소리 장면은 붙어서 나오지 않는다.\n· 마지막 장면까지 합쳐 최대 6턴이다. (파도 2 + 다른 소리 최대 2 + 문고리 1 + 마지막 1)\n(예시) {M}=1 → 다른 소리(북소리) → 파도 소리(첫 번째 두드림) → 문고리 → 파도 소리(두 번째 두드림) → 마지막 장면.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"문 안쪽에서 {소리}가 들려온다.","choices":[{"text":"문을 두드린다","result":"→ (파도 소리일 때) {두드림}을 1 올린다. “문 안쪽이 잠잠해진다.”로. {두드림}이 2가 되면 마지막 장면으로, 아니면 다른 장면 중 하나로.\n→ ({다른 소리}일 때) 즉사.","pass":false,"death":false,"targets":[]},{"text":"문을 연다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"문에 손대지 않고 그냥 젓는다","result":"→ ({다른 소리}일 때) “소리가 멎는다.”로. 다른 장면 중 하나로.\n→ (파도 소리일 때) 즉사.","pass":false,"death":false,"targets":[]},{"text":"문고리가 멎을 때까지 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"문고리가 덜그럭거리며 흔들린다.","choices":[{"text":"문고리가 멎을 때까지 기다린다","result":"→ “문고리가 멎는다.”로. 다른 장면 중 하나로.","pass":false,"death":false,"targets":[]},{"text":"문을 두드린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"문을 연다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"문에 손대지 않고 그냥 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"문 안쪽이 고요해졌다. 문고리도 멈춰 있다. 앞쪽 물빛이 다르다.","choices":[{"text":"문을 열고 통과하며 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"문을 두드린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"문에서 물러난다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":15,"name":"물거품 호수","description":"배 왼쪽의 물은 앞으로, 오른쪽의 물은 뒤로 흐른다. 두 물이 맞닿은 곳에 물거품이 길게 늘어서 있다.","law":"서로 반대로 흐르는 두 물살 사이에 물거품이 생긴다. 물거품이 한쪽으로 밀려가 가라앉으면 그 반대편 물로 나아간다. 거품이 가운데 모여 멎으면 두 물살 사이로 나아간다. 거품이 가라앉는 쪽으로는 가지 않는다.","hints":["거품을 삼키는 물은 배도 삼킨다네. 두 물이 다시 만나거든 서두르지 말게."],"rumors":["거품이 가라앉는 쪽의 반대로. 다시 만나면 기다림. 가운데 모이면 사이로."],"hex":"#6599a0","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"물거품이 왼쪽으로 밀려간다. 왼쪽 물에 닿은 거품이 하나씩 가라앉는다.","choices":[{"text":"오른쪽 물로 나아간다","result":"→ “앞쪽에서 두 물길이 다시 만난다.”로.","pass":false,"death":false,"targets":[2]},{"text":"왼쪽 물살을 따라 나아간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"거품이 가라앉는 쪽으로 이동한다.","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물거품이 오른쪽으로 밀려간다. 오른쪽 물에 닿은 거품이 하나씩 가라앉는다.","choices":[{"text":"왼쪽 물로 나아간다","result":"→ “앞쪽에서 두 물길이 다시 만난다.”로.","pass":false,"death":false,"targets":[2]},{"text":"오른쪽 물살을 따라 나아간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"거품이 가라앉는 쪽으로 이동한다.","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"앞쪽에서 두 물길이 다시 만난다. 거품이 어디에도 가라앉지 않는다.","choices":[{"text":"기다린다","result":"→ “물거품이 가운데에 모였다. 이번에는 어느 쪽으로도 밀려가지 않는다.”로.","pass":false,"death":false,"targets":[3]},{"text":"오른쪽 물로 나아간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"왼쪽 물로 나아간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"거품이 가라앉는 쪽으로 이동한다.","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물거품이 가운데에 모였다. 이번에는 어느 쪽으로도 밀려가지 않는다.","choices":[{"text":"두 물살 사이로 나아간다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"한쪽 물살을 골라 나아간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"물거품이 움직일 때까지 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":16,"name":"에메랄드빛 호수","description":"물이 불투명한 에메랄드빛이다. 긴 머리카락이 물에서 올라와 있다. 발치에 빗이 놓여 있다.","law":"머리카락은 위에서 아래로만 빗는다. 엉킨 곳에서는 멈추고, 억지로 풀거나 끊지 않는다. 빠진 머리카락은 한 올도 남기지 않고 물에 돌려준다. 빗은 챙기지 않고 물에 던진 뒤, 머뭇거리지 않고 곧바로 젓는다.","hints":["긴 것은 흐르는 대로 쓸어 주고, 쓰던 것은 이 물에 남기게."],"rumors":["위에서 아래로. 엉키면 멈춤. 빠진 머리는 물에. 빗은 던지고 곧장 노."],"hex":"#73815d","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"긴 머리카락이 뱃전에 늘어져 있다. 발치에 빗이 놓여 있다.","choices":[{"text":"위에서 아래로 빗는다","result":"→ “빗이 중간에서 걸렸다. 빗살 사이에 머리카락이 몇 올 끼었다.”로.","pass":false,"death":false,"targets":[2]},{"text":"아래에서 위로 빗는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"건드리지 않고 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"같이 탄 선원이 빗을 집어 든다. 머리카락을 아래에서 위로 쓸어 올리려 한다.","choices":[{"text":"선원에게서 빗을 받아 위에서 아래로 빗는다","result":"→ “빗이 중간에서 걸렸다. 빗살 사이에 머리카락이 몇 올 끼었다.”로.","pass":false,"death":false,"targets":[2]},{"text":"선원이 빗게 둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선원을 말리기만 한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"빗이 중간에서 걸렸다. 빗살 사이에 머리카락이 몇 올 끼었다.","choices":[{"text":"멈추고 빗살에서 머리카락을 뗀다","result":"→ “손바닥에 빠진 머리카락이 모였다. 물속의 머리카락이 가지런해졌다.”로.","pass":false,"death":false,"targets":[3]},{"text":"힘주어 빗어 내린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"엉킨 곳을 끊어 낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"빗을 빼서 처음부터 다시 빗는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"손바닥에 빠진 머리카락이 모였다. 물속의 머리카락이 가지런해졌다.","choices":[{"text":"물에 돌려준다","result":"→ “뱃전이 비었다. 발치에 빗만 남았다.”로.","pass":false,"death":false,"targets":[4]},{"text":"한 올만 남겨 둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"태워 없앤다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"쥔 채 머뭇거린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"뱃전이 비었다. 발치에 빗만 남았다.","choices":[{"text":"빗을 물에 던지고 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"빗을 챙겨 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"빗을 물에 던진다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":17,"name":"쪽빛 호수","description":"물이 쪽빛이다. 물 위로 종소리가 울린다. 어디서 울리는지는 알 수 없다.","law":"종소리가 점점 커지면 소리가 오는 쪽의 반대쪽으로 뱃머리를 돌려 비켜 간다. 점점 작아지면 뱃길을 바꾸지 않고 그대로 젓는다. 종소리가 멎으면 소리가 났던 쪽으로 가지 않고 앞쪽으로 젓는다.","hints":["커지는 울음과 여위는 울음은 대하는 법이 다르다네."],"rumors":["커지면 반대로 비키기, 작아지면 그대로. 그치면 앞으로."],"hex":"#9bb8c2","randomRules":"· {쪽}: 왼쪽 / 오른쪽 중 하나. 종소리 장면이 나올 때마다 새로 정한다. {반대쪽}은 그 반대다.\n· {N}: 2 / 3 중 하나. 마지막 장면 전까지 넘겨야 하는 종소리 장면 수다. 입장할 때 정하고, 화면에는 드러내지 않는다.\n· \"커진다\" 장면과 \"작아진다\" 장면은 한 호수에서 각각 한 번 이상 나온다.\n· 두 장면은 문장 구조가 같고, 소리의 변화만 다르게 쓴다.\n(예시) {N}=2 → \"왼쪽에서… 점점 커진다\"가 나오면 오른쪽으로 돌려 비켜 가고, 다음에 \"오른쪽에서… 점점 작아진다\"가 나오면 그대로 젓는다. 그러면 마지막 장면이 나온다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"{쪽}에서 종소리가 들린다. 소리가 점점 커진다.","choices":[{"text":"뱃머리를 {반대쪽}으로 돌려 비켜 간다","result":"→ 종소리가 뱃전 곁을 스치듯 지나간다. 넘긴 장면이 {N}에 못 미치면 다른 종소리 장면 중 하나로. {N}에 닿으면 \"종소리가 뚝 끊긴다. 울림이 사라진 자리에 다른 색의 물이 잔잔하게 펼쳐진다.\"로.","pass":false,"death":false,"targets":[2]},{"text":"뱃길을 바꾸지 않고 그대로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃머리를 {쪽}으로 돌린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"젓기를 멈추고 소리에 귀를 기울인다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"{쪽}에서 종소리가 들린다. 소리가 점점 작아진다.","choices":[{"text":"뱃길을 바꾸지 않고 그대로 젓는다","result":"→ 종소리가 뒤로 멀어진다. 넘긴 장면이 {N}에 못 미치면 다른 종소리 장면 중 하나로. {N}에 닿으면 \"종소리가 뚝 끊긴다. 울림이 사라진 자리에 다른 색의 물이 잔잔하게 펼쳐진다.\"로.","pass":false,"death":false,"targets":[2]},{"text":"소리를 따라 뱃머리를 {쪽}으로 돌린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃머리를 {반대쪽}으로 돌려 비켜 간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"젓기를 멈추고 소리에 귀를 기울인다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"종소리가 뚝 끊긴다. 울림이 사라진 자리에 다른 색의 물이 잔잔하게 펼쳐진다.","choices":[{"text":"앞쪽으로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"종소리가 났던 쪽으로 저어 간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"종소리가 다시 들리는지 귀를 기울인다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃머리를 돌려 지나온 쪽을 살핀다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":18,"name":"푸른 호수","description":"물이 푸르게 바뀌었다. 배 밑으로 푸른 것이 지나간다. 한참을 보아도 끝이 없다. 전에 본 것과 닮았다.","law":"입을 벌리면 물을 주고, 입을 다문 채 배를 감싸면 피를 준다. 꼬리를 흔들면 손을 흔들어 인사하고 떠난다.","hints":["푸른 아이는 언니와 입맛이 엇갈린다네. 보내는 길엔 손을 흔들어 주게."],"rumors":["벌린 입엔 물, 다문 입엔 피. 흔드는 꼬리엔 손 흔들어 인사."],"hex":"#4289c9","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"눈앞이 온통 푸른 비늘이다. 입이 벌어진다.","choices":[{"text":"물을 떠서 입에 붓는다","result":"→ 그것이 물속으로 내려간다. “푸른 꼬리가 흔들린다. 그 너머로 다른 물빛이 보인다.”로.","pass":false,"death":false,"targets":[3]},{"text":"핏방울을 입에 떨어뜨린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"눈앞이 온통 푸른 비늘이다. 입이 닫힌다. 몸통이 뱃전을 감싼다.","choices":[{"text":"핏방울을 입에 떨어뜨린다","result":"→ 몸통이 풀린다. “푸른 꼬리가 흔들린다. 그 너머로 다른 물빛이 보인다.”로.","pass":false,"death":false,"targets":[3]},{"text":"물을 떠서 입에 붓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"같이 탄 선원이 물을 한 바가지 떠 든다. 푸른 것의 입은 닫혀 있고, 몸통이 뱃전을 감싼다.","choices":[{"text":"선원을 말리고 핏방울을 입에 떨어뜨린다","result":"→ 몸통이 풀린다. “푸른 꼬리가 흔들린다. 그 너머로 다른 물빛이 보인다.”로.","pass":false,"death":false,"targets":[3]},{"text":"선원이 물을 붓게 둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선원을 말리고 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"푸른 꼬리가 흔들린다. 그 너머로 다른 물빛이 보인다.","choices":[{"text":"꼬리를 향해 손을 흔들고 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"인사 없이 꼬리 너머로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"꼬리가 멎기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":19,"name":"귤빛 호수","description":"물이 귤빛이다. 어느새 눈앞에 돌멩이 하나와 접힌 종이 한 장, 녹슨 가위가 나란히 놓여 있다. 아무도 올려놓지 않았다. 그중 하나가 우리 쪽으로 조금 밀려난다.","law":"뱃전에 놓인 것이 가위바위보를 청하면 응한다. 이겨도 안 되고 져도 안 되며, 늘 비겨야 한다. 먼저 내지 않고 그것이 낸 뒤에 같은 것을 낸다. 세 번 비기면 그것이 물러난다.","hints":["뱃전의 놀이꾼은 승부를 싫어한다네."],"rumors":["먼저 내지 않기. 같은 것 내기. 세 번 비기면 노."],"hex":"#db8a4b","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"돌멩이가 우리 쪽으로 밀려난다. 종이와 가위는 그대로 있다.","choices":[{"text":"돌멩이를 낸다","result":"→ 돌멩이가 제자리로 돌아간다. 비긴 횟수가 셋이 아니라면 다른 판 장면 중 하나로. 셋이라면 “돌멩이와 종이와 가위가 가만히 놓여 있다. 아무것도 밀려나지 않는다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[3]},{"text":"종이를 낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"가위를 낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"아무것도 내지 않고 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"접힌 종이가 우리 쪽으로 밀려난다. 돌멩이와 가위는 그대로 있다.","choices":[{"text":"돌멩이를 낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"종이를 낸다","result":"→ 종이가 제자리로 돌아간다. 비긴 횟수가 셋이 아니라면 다른 판 장면 중 하나로. 셋이라면 “돌멩이와 종이와 가위가 가만히 놓여 있다. 아무것도 밀려나지 않는다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[3]},{"text":"가위를 낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"아무것도 내지 않고 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"녹슨 가위가 우리 쪽으로 밀려난다. 돌멩이와 종이는 그대로 있다.","choices":[{"text":"돌멩이를 낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"종이를 낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"가위를 낸다","result":"→ 가위가 제자리로 돌아간다. 비긴 횟수가 셋이 아니라면 다른 판 장면 중 하나로. 셋이라면 “돌멩이와 종이와 가위가 가만히 놓여 있다. 아무것도 밀려나지 않는다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[3]},{"text":"아무것도 내지 않고 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"돌멩이와 종이와 가위가 가만히 놓여 있다. 아무것도 밀려나지 않는다. 앞쪽 물빛이 다르다.","choices":[{"text":"젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"셋을 물에 쓸어 넣는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":20,"name":"덮는 호수","description":"배 앞쪽이 뿌옇다. 수면에서 어떤 것이 올라와 뱃전을 덮는다. 숨을 내쉬기가 힘들어진다.","law":"무언가 배를 덮으면 숨을 멈춘다. 걷히면 숨을 천천히 쉰다. 걷힌 뒤에 숨을 참거나 크게 몰아쉬어서는 안 된다. 숨이 쉬어지면 그대로 젓는다.","hints":["이불이 덮일 땐 숨을 품고, 걷힐 땐 살며시 놓게."],"rumors":["덮이면 숨 멈춤, 걷히면 천천히 내쉼. 고르면 노."],"hex":"#c3c8c4","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"무언가 뱃전을 넘어 배를 덮는다. 서로의 얼굴이 보이지 않는다.","choices":[{"text":"숨을 멈춘다","result":"→ 잠시 머무른 그것이 흩어진다. “그것이 걷혔다. 가슴이 터질 듯하다.”로.","pass":false,"death":false,"targets":[1]},{"text":"젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"손으로 휘저어 흩는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"그것이 걷혔다. 가슴이 터질 듯하다.","choices":[{"text":"숨을 천천히 내쉰다.","result":"→ “그것이 걷히고 뱃머리 앞이 트였다. 숨이 고르다.”로.","pass":false,"death":false,"targets":[2]},{"text":"숨을 크게 쉰다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"숨을 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"그것이 걷히고 뱃머리 앞이 트였다. 숨이 고르다.","choices":[{"text":"그대로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]}]}]},{"id":21,"name":"그림자 호수","description":"물 위에 배 그림자가 또렷하다. 그림자 속에 사람 그림자들이 나란히 앉아 있다.","law":"물에 비친 배 그림자 속 사람 수를 배 위와 맞춘다. 그림자가 하나 많으면 모두 엎드려 우리 그림자를 지우고, 엎드린 채 기다려 남은 하나가 떨어져 나가게 한다. 그림자는 노로 치거나 가르지 않으며, 말을 걸지 않는다. 수가 같으면 쫓지도 떼어 놓지도 말고 그대로 젓는다.","hints":["물에 앉은 식구가 늘거든 다 같이 낮아지게."],"rumors":["하나 많으면 모두 엎드림. 엎드린 채 기다림. 같으면 그대로."],"hex":"#53656c","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"물 위에 배 그림자가 누워 있다. 그림자 속 사람이 우리보다 하나 많다.","choices":[{"text":"모두 뱃바닥에 엎드린다","result":"→ 사람 그림자들이 하나씩 지워진다. “모두 엎드렸다. 물 위엔 배 그림자와 그 위에 앉은 그림자 하나만 남았다.”로.","pass":false,"death":false,"targets":[1]},{"text":"하나 많은 그림자를 노로 친다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"그대로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"모두 엎드렸다. 물 위엔 배 그림자와 그 위에 앉은 그림자 하나만 남았다.","choices":[{"text":"엎드린 채 기다린다","result":"→ 남은 그림자가 떨어져 나간다. “그림자와 우리 수가 같다. 그림자가 가만히 배를 따라온다.”로.","pass":false,"death":false,"targets":[2]},{"text":"고개를 들어 남은 그림자를 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"남은 그림자에게 말을 건다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"그림자와 우리 수가 같다. 그림자가 가만히 배를 따라온다.","choices":[{"text":"그대로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"다시 엎드려 그림자를 지운다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노로 그림자를 갈라 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":22,"name":"세 갈래 호수","description":"물이 한 빛이 아니다. 세 가지 물이 기름처럼 섞이지 않고 나란히 흐른다. 배가 지나간 자리만 잠깐 다른 빛이 된다.","law":"두 물빛이 만나 세 갈래로 나뉘면, 두 빛을 섞은 빛의 갈래로 든다. 한 빛만 흐르는 갈래로는 들지 않는다. 빛이 엉겨 탁해지면 노를 거두고 물살에 맡긴다. 물빛이 고르면 건드리지 않고 젓는다.","hints":["두 어미가 만나거든 둘을 닮은 아이를 따라가게."],"rumors":["섞인 빛 갈래로. 흐리면 노 거두기. 고르면 그대로."],"hex":"#ac90ae","randomRules":"· {빛1}, {빛2}: 붉은 / 푸른 / 노란 중 서로 다른 둘.\n· {섞인 빛}: 붉은+푸른 → 보랏빛, 푸른+노란 → 초록빛, 붉은+노란 → 주황빛.\n· 장면 문장 안에서 세 갈래를 말하는 순서도 매번 섞는다.\n(예시) 붉은+푸른 → “앞에서 붉은 물과 푸른 물이 만나 세 갈래로 나뉜다. 붉은 갈래, 푸른 갈래, 보랏빛 갈래.”","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"앞에서 {빛1} 물과 {빛2} 물이 만나 세 갈래로 나뉜다. {빛1} 갈래, {빛2} 갈래, {섞인 빛} 갈래.","choices":[{"text":"{섞인 빛} 갈래로 든다","result":"→ 배가 {섞인 빛} 물을 탄다. “물빛이 한 가지로 고르다. 앞쪽이 트였다.”로.","pass":false,"death":false,"targets":[2]},{"text":"{빛1} 갈래로 든다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"{빛2} 갈래로 든다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"두 물의 경계에 노를 담가 휘젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물이 탁하다. 모든 빛이 엉겨 바닥이 보이지 않는다.","choices":[{"text":"노를 거두고 물살에 배를 맡긴다","result":"→ 물살이 배를 밀어 탁한 데를 벗어난다. “앞에서 {빛1} 물과 {빛2} 물이 만나 세 갈래로 나뉜다. {빛1} 갈래, {빛2} 갈래, {섞인 빛} 갈래.”로. (빛은 새로 정한다.)","pass":false,"death":false,"targets":[0]},{"text":"탁한 물을 힘껏 저어 빠져나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"조금이라도 옅은 쪽으로 노를 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물빛이 한 가지로 고르다. 앞쪽이 트였다.","choices":[{"text":"그대로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"물에 손을 담가 빛을 확인한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노로 물을 휘저어 빛을 살핀다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":23,"name":"은빛 호수","description":"물이 은빛으로 얇게 떨린다. 수면에 크기가 다른 은빛 종 셋이 떠 있다. 물 밑에서 {첫째} 종이 먼저 울고, {둘째} 종, {셋째} 종이 뒤따른다.","law":"물 밑에서 종이 운 순서를 기억해 두었다가, 수면의 은빛 종을 그 거꾸로 하나씩 친다. 들은 순서대로 치지 않는다. 순서를 틀리면 종 셋이 다시 떠올라 새 순서로 운다. 가라앉은 종은 다시 치거나 건지지 않고, 떠 있는 종을 두고 떠나지 않는다. 마지막 종을 치면 그대로 지나간다.","hints":["물 밑의 셋은 거꾸로 달래야 잠든다네."],"rumors":["들은 순서의 거꾸로. 가라앉은 종은 두기. 남은 종 두고 떠나지 않기."],"hex":"#b6c4d1","randomRules":"· {첫째}, {둘째}, {셋째}: 큰 / 가운데 / 작은을 섞은 순서.\n\n입장할 때 한 번 정한다.\n\"은빛 종 셋이…\" 장면이 회귀로 다시 나올 때마다 새로 정한다.\n같은 장면이 \"로 다시.\"로 반복될 때는 유지한다.\n· 장면 문장에서 떠 있는 종을 말하는 순서는 매번 섞는다. 말하는 순서가 힌트가 되지 않게 하기 위해서다.\n(예시) 큰 → 작은 → 가운데로 울었다면, 정답은 가운데 → 작은 → 큰 순서로 치는 것이다.\n\n[제작자 체류 판정]\n· 종 세 개를 역순으로 치고 떠나려면 4회 선택이 필요하다. 체류 상한은 4~6턴에서 정한다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"은빛 종 셋이 수면에 떠 있다. 물 밑에서 {첫째} 종, {둘째} 종, {셋째} 종 순으로 운다.","choices":[{"text":"{셋째} 종을 친다","result":"→ {셋째} 종이 울림을 머금고 가라앉는다. “{셋째} 종이 가라앉아 있다. {첫째} 종과 {둘째} 종이 떠 있다.”로.","pass":false,"death":false,"targets":[1]},{"text":"{첫째} 종을 친다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"{둘째} 종을 친다","result":"→ 종 셋이 한꺼번에 흔들린다. 순서를 새로 정한다. “은빛 종 셋이 수면에 떠 있다. 물 밑에서 {첫째} 종, {둘째} 종, {셋째} 종 순으로 운다.”로 다시.","pass":false,"death":false,"targets":[0]},{"text":"아무것도 치지 않고 듣기만 한다","result":"→ 같은 순서로 한 번 더 운다. 순서는 그대로다. “은빛 종 셋이 수면에 떠 있다. 물 밑에서 {첫째} 종, {둘째} 종, {셋째} 종 순으로 운다.”로 다시.","pass":false,"death":false,"targets":[0]}]},{"text":"{셋째} 종이 가라앉아 있다. {첫째} 종과 {둘째} 종이 떠 있다.","choices":[{"text":"{둘째} 종을 친다","result":"→ {둘째} 종이 가라앉는다. “{셋째} 종과 {둘째} 종이 가라앉았다. {첫째} 종 하나만 떠 있다.”로.","pass":false,"death":false,"targets":[2]},{"text":"{첫째} 종을 친다","result":"→ 가라앉았던 종이 다시 떠오른다. 순서를 새로 정한다. “은빛 종 셋이 수면에 떠 있다. 물 밑에서 {첫째} 종, {둘째} 종, {셋째} 종 순으로 운다.”로.","pass":false,"death":false,"targets":[0]},{"text":"떠 있는 두 종을 함께 친다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"가라앉은 {셋째} 종을 건져 올린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"{셋째} 종과 {둘째} 종이 가라앉았다. {첫째} 종 하나만 떠 있다.","choices":[{"text":"{첫째} 종을 친다","result":"→ 마지막 울림이 물 밑으로 내려간다. “마지막 울림이 물 밑으로 내려간다. 은빛 물길이 옅어진다.”로.","pass":false,"death":false,"targets":[3]},{"text":"남은 종을 두고 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"가라앉은 종 하나를 한 번 더 친다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"남은 종을 건져 배에 싣는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"마지막 울림이 물 밑으로 내려간다. 은빛 물길이 옅어진다.","choices":[{"text":"노를 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]}]}]},{"id":24,"name":"남빛 호수","description":"물이 밤처럼 짙은 남빛이다. 하늘과 물이 같은 빛이라 어디가 끝인지 모른다. 멀리서 노 젓는 소리가 난다. 우리 배 소리가 아니다.","law":"어둠 속에서 다가오는 배는 불빛으로 읽는다. 붉은 불만 보이면 노를 멈추고 그 배를 먼저 보낸다. 푸른 불만 보이면 길을 지키고 그대로 젓는다. 붉은 불과 푸른 불이 함께 보이면 뱃머리를 오른쪽으로 돌린다. 어느 때든 왼쪽으로는 돌리지 않는다. 두 척을 비켜 보내면 지나간 배를 부르거나 기다리지 않고 젓는다.","hints":["붉은 눈과 푸른 눈은 비키는 법이 다르다네. 숟가락 쥐는 손을 잊지 말게."],"rumors":["붉은 불엔 멈춤, 푸른 불엔 그대로, 두 불엔 오른쪽. 왼쪽은 절대 금물."],"hex":"#293d7d","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"어둠 속에서 배 한 척이 다가온다. 붉은 불 하나만 보인다.","choices":[{"text":"노를 멈추고 그 배를 먼저 보낸다","result":"→ 배가 뱃머리 앞을 가로질러 지나간다. 첫 번째라면 다른 불빛 장면 중 하나로. 두 번째라면 “배가 뒤쪽 어둠으로 멀어진다. 불빛이 하나씩 꺼진다.”로.","pass":false,"death":false,"targets":[3]},{"text":"그대로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃머리를 왼쪽으로 돌린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃머리를 오른쪽으로 돌린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"어둠 속에서 배 한 척이 다가온다. 푸른 불 하나만 보인다.","choices":[{"text":"그대로 젓는다","result":"→ 저 배가 뒤로 돌아 비켜 간다. 첫 번째라면 다른 불빛 장면 중 하나로. 두 번째라면 “배가 뒤쪽 어둠으로 멀어진다. 불빛이 하나씩 꺼진다.”로.","pass":false,"death":false,"targets":[3]},{"text":"노를 멈추고 그 배를 먼저 보낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃머리를 왼쪽으로 돌린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃머리를 오른쪽으로 돌린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"어둠 속에서 배 한 척이 다가온다. 붉은 불과 푸른 불이 나란히 보인다.","choices":[{"text":"뱃머리를 오른쪽으로 돌린다","result":"→ 두 배가 왼쪽 뱃전끼리 스쳐 지난다. 첫 번째라면 다른 불빛 장면 중 하나로. 두 번째라면 “배가 뒤쪽 어둠으로 멀어진다. 불빛이 하나씩 꺼진다.”로.","pass":false,"death":false,"targets":[3]},{"text":"뱃머리를 왼쪽으로 돌린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"그대로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 멈추고 그 배를 먼저 보낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"배가 뒤쪽 어둠으로 멀어진다. 불빛이 하나씩 꺼진다.","choices":[{"text":"젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"지나간 배를 불러 세운다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"불빛이 다 꺼질 때까지 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":25,"name":"금빛 호수","description":"물이 금빛으로 반짝인다. 바닥이 보이지 않는다. 발치에 동전들이 쌓여 있다.","law":"물에서 올라온 손이 뱃전을 두드린 수만큼 동전을 손바닥에 올린다. 모자라면 손이 한 번 더 두드리니 모자란 만큼 더 올린다. 넘치게 올리면 손이 거스름을 내미는데, 받지 않고 손을 덮어 오므려 준다. 올린 동전은 도로 거두지 않는다. 손을 못 본 척하지 않는다. 손이 가라앉은 뒤에는 그 자리를 건드리지 않고 젓는다.","hints":["두드린 만큼만 치르게. 거스름은 받지 말게."],"rumors":["두드린 수만큼 동전. 모자라면 더, 거스름은 받지 않고 손 덮기."],"hex":"#caac56","randomRules":"· {N}: 두 / 세 / 네 중 하나. 장면에는 \"똑\"을 {N}번 이어 쓴다.\n· {N-1}, {N+1}: {N}보다 하나 적은 수와 하나 많은 수. 두 → 한 / 세, 세 → 두 / 네, 네 → 세 / 다섯.\n(예시) {N}=세 → “…뱃전을 두드린다. 똑, 똑, 똑.” 선택지는 엽전 세 닢 / 두 닢 / 네 닢.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"뱃머리 옆으로 투명한 손이 올라와 손바닥을 편다. 뱃전을 두드린다. {똑 × N}.","choices":[{"text":"동전 {N} 닢을 올린다","result":"→ 손이 동전을 쥐고 가라앉는다. “손이 가라앉은 자리에 금빛이 번진다. 앞쪽 물이 열렸다.”로.","pass":false,"death":false,"targets":[3]},{"text":"동전 {N-1} 닢을 올린다","result":"→ “손바닥에 동전이 놓여 있다. 손이 뱃전을 한 번 더 두드린다. 똑.”로.","pass":false,"death":false,"targets":[1]},{"text":"동전 {N+1} 닢을 올린다","result":"→ “손이 동전 한 닢을 집어 이쪽으로 내민다.”로.","pass":false,"death":false,"targets":[2]},{"text":"손을 못 본 척 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"손바닥에 동전이 놓여 있다. 손이 뱃전을 한 번 더 두드린다. 똑.","choices":[{"text":"한 닢을 더 올린다","result":"→ 손이 동전을 쥐고 가라앉는다. “손이 가라앉은 자리에 금빛이 번진다. 앞쪽 물이 열렸다.”로.","pass":false,"death":false,"targets":[3]},{"text":"두 닢을 더 올린다","result":"→ “손이 동전 한 닢을 집어 이쪽으로 내민다.”로.","pass":false,"death":false,"targets":[2]},{"text":"올린 동전을 도로 거둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"손이 동전 한 닢을 집어 이쪽으로 내민다.","choices":[{"text":"받지 않고 손을 덮어 오므려 준다","result":"→ 손이 오므린 채 가라앉는다. “손이 가라앉은 자리에 금빛이 번진다. 앞쪽 물이 열렸다.”로.","pass":false,"death":false,"targets":[3]},{"text":"동전을 받는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"손을 밀어 물속으로 돌려보낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"손이 가라앉은 자리에 금빛이 번진다. 앞쪽 물이 열렸다.","choices":[{"text":"젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"고마움에 동전을 한 닢 더 던진다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"손이 있던 자리를 노로 휘저어 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":26,"name":"부르는 호수","description":"물이 시에나빛이다. 배가 들어서자 물 밑에서 어디선가 들었던 목소리가 올라온다. [플레이어]는 {내 자리}에 앉아 있다.","law":"물 밑에서 배 위의 자리를 부르면, 그 자리에 앉은 사람만 \"여기 있다\"고 대답한다. 내 자리를 부르면 내가 대답하고, 선원의 자리를 부르면 그 선원이 대답하게 둔다. 대신 대답하거나 함께 대답하지 않는다. 아무도 앉지 않은 자리를 부르면 아무도 대답하지 않는다. 그때 \"없다\"고 말하거나 그 자리를 살피지 않는다. 소리가 멎으면 묻거나 기다리지 않고 젓는다.","hints":["물 밑의 점호엔 제 자리만 답하게."],"rumors":["내 자리는 나, 선원 자리는 선원, 빈자리는 침묵. 멎으면 노."],"hex":"#71918e","randomRules":"· {내 자리}: 뱃머리 / 가운데 / 고물 중 하나. 입장할 때 정하고 호수를 나갈 때까지 유지한다.\n· {선원 자리}: {내 자리}를 뺀 둘 중 하나. 장면이 나올 때마다 새로 정한다.\n· {없는 자리}: 돛대 꼭대기 / 뱃전 바깥 / 배 밑 중 하나. 장면이 나올 때마다 새로 정한다.\n(예시) {내 자리}=고물일 때 “'뱃머리에 앉은 이.'”가 들리면, 선원이 대답할 차례다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"물 밑에서 부르는 소리가 올라온다. ‘{내 자리}에 앉은 이.’","choices":[{"text":"\"여기 있다\"고 대답한다","result":"→ 소리가 잠시 멎는다. “물 밑에서 부르는 소리가 올라온다. ‘{없는 자리}에 앉은 이.’”로.","pass":false,"death":false,"targets":[2]},{"text":"아무도 대답하지 않는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"옆 선원에게 대신 대답하게 한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"다 같이 대답한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물 밑에서 부르는 소리가 올라온다. ‘{선원 자리}에 앉은 이.’","choices":[{"text":"{선원 자리}의 선원이 대답하게 둔다","result":"→ 소리가 잠시 멎는다. “물 밑에서 부르는 소리가 올라온다. ‘{없는 자리}에 앉은 이.’”로.","pass":false,"death":false,"targets":[2]},{"text":"내가 대신 \"여기 있다\"고 대답한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"아무도 대답하지 않는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"대답하려는 선원의 입을 막는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물 밑에서 부르는 소리가 올라온다. ‘{없는 자리}에 앉은 이.’","choices":[{"text":"아무도 대답하지 않는다","result":"→ “부르는 소리가 멎었다. 물 밑이 조용하다.”로.","pass":false,"death":false,"targets":[3]},{"text":"\"거기엔 아무도 없다\"고 대답한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"불린 자리를 돌아본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"대답 대신 노를 저어 멀어진다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"부르는 소리가 멎었다. 물 밑이 조용하다.","choices":[{"text":"젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"물에 대고 묻는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":27,"name":"도는 호수","description":"물이 청색빛이다. 배가 들어서자 뱃머리가 저절로 한쪽으로 쏠린다. 멀리서 물이 한 방향으로 감기는 소용돌이 소리가 난다. 가운데로 갈수록 물빛이 짙다.","law":"소용돌이가 도는 쪽을 따라 함께 돈다. 거슬러 젓거나 한가운데를 가로지르지 않고, 노를 거두지도 않는다. 바깥 고리에 닿으면 곧장 꺾지 말고, 도는 결을 따라 비스듬히 빠져나간다. 소용돌이가 거꾸로 돌기 시작하면 하던 대로 젓지 말고, 뱃머리를 돌려 새로 도는 쪽을 따른다.","hints":["도는 물과는 같이 돌아야 놓아준다네."],"rumors":["도는 쪽 따라. 끝에선 비스듬히. 거꾸로 돌면 새 쪽 따라."],"hex":"#619b98","randomRules":"· {도는 쪽}: 왼쪽 / 오른쪽 중 하나. 입장할 때 정한다. \"거꾸로 돈다\" 장면이 나오면 반대로 바꾸고, 그 뒤로는 바뀐 값을 쓴다.\n· {반대쪽}: {도는 쪽}의 반대.\n(예시) {도는 쪽}=왼쪽 → “물이 왼쪽으로 감겨 돈다.” 이때 오른쪽으로 저으면 거슬러 젓는 것이다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"배가 소용돌이 안쪽 고리에 들어 있다. 물이 {도는 쪽}으로 감겨 돈다. 한가운데가 움푹 꺼져 있다.","choices":[{"text":"{도는 쪽}으로 물을 따라 젓는다","result":"→ 배가 한 바퀴 돌며 밖으로 밀려난다. “배가 바깥 고리까지 나왔다. 물이 {도는 쪽}으로 돈다. 테두리 너머로 잔잔한 물이 보인다.”로.","pass":false,"death":false,"targets":[1]},{"text":"{반대쪽}으로 거슬러 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"한가운데를 가로질러 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 거두고 물살에 맡긴다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"배가 바깥 고리까지 나왔다. 물이 {도는 쪽}으로 돈다. 테두리 너머로 잔잔한 물이 보인다.","choices":[{"text":"도는 결을 따라가며 바깥으로 비스듬히 빠져나간다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"테두리를 향해 곧장 꺾어 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"{반대쪽}으로 꺾어 빠져나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"한 바퀴 더 돌며 때를 본다","result":"→ 소용돌이가 멈칫한다. “소용돌이가 멈칫하더니 거꾸로 돈다. 이제 물이 {도는 쪽}으로 감긴다.”로.","pass":false,"death":false,"targets":[2]}]},{"text":"소용돌이가 멈칫하더니 거꾸로 돈다. 이제 물이 {도는 쪽}으로 감긴다.","choices":[{"text":"뱃머리를 돌려 {도는 쪽}으로 따라 젓는다","result":"→ 배가 새 물결을 타고 밖으로 밀려난다. “배가 바깥 고리까지 나왔다. 물이 {도는 쪽}으로 돈다. 테두리 너머로 잔잔한 물이 보인다.”로.","pass":false,"death":false,"targets":[1]},{"text":"하던 대로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 거두고 물이 멎기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":28,"name":"별빛 호수","description":"물이 별처럼 반짝인다. 물에 별이 함께 떠 있다. 어느 쪽이 위인지 헷갈린다.","law":"하늘에만 있고 물에는 비치지 않는 별을 향해 젓는다. 물에 비친 별은 길이 아니며, 물에만 있고 하늘에 없는 별은 더더욱 따르지 않는다. 하늘에만 있는 별이 없으면 노를 멈추고 고개를 든 채 하늘만 본다. 길을 잡은 뒤에는 물을 내려다보지 않고, 고개를 든 채 젓는다.","hints":["물에 앉은 별은 길을 모른다네."],"rumors":["하늘에만 있는 별로. 없으면 멈추고 위만. 고개는 계속 위."],"hex":"#203044","randomRules":"· {참 쪽}: 왼쪽 / 앞쪽 / 오른쪽 중 하나. 하늘에만 있는 별의 자리.\n· {거짓 쪽}: 왼쪽 / 앞쪽 / 오른쪽 중 하나. 물에만 있는 별의 자리.\n· {다른 쪽1}, {다른 쪽2}: 그 장면에서 남은 두 자리.\n(예시) {참 쪽}=오른쪽 → “하늘에 별 셋이 떠 있다. 물에는 둘만 비친다. 오른쪽 별 아래 물이 비어 있다.”","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"하늘에 별 셋이 떠 있다. 물에는 둘만 비친다. {참 쪽} 별 아래 물이 비어 있다.","choices":[{"text":"{참 쪽} 별을 향해 젓는다","result":"→ 뱃머리가 별 쪽으로 돈다. “별 하나가 뱃머리 위에 걸려 있다. 뱃전 아래에서도 무언가 반짝인다.”로.","pass":false,"death":false,"targets":[2]},{"text":"{다른 쪽1} 별을 향해 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"{다른 쪽2} 별을 향해 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"물에 비친 별을 따라 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물에 별 셋이 비친다. 하늘에는 둘뿐이다. {거짓 쪽} 물별 위 하늘이 비어 있다.","choices":[{"text":"노를 멈추고 고개를 든 채 하늘만 본다","result":"→ 구름 한 자락이 걷히며 하늘에 별 하나가 더 드러난다. “하늘에 별 셋이 떠 있다. 물에는 둘만 비친다. {참 쪽} 별 아래 물이 비어 있다.”로.","pass":false,"death":false,"targets":[0]},{"text":"{거짓 쪽} 물별을 향해 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"하늘에 있는 두 별 중 밝은 쪽으로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"등불을 내밀어 물별을 비춰 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"별 하나가 뱃머리 위에 걸려 있다. 뱃전 아래에서도 무언가 반짝인다.","choices":[{"text":"고개를 든 채 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"뱃전 아래 반짝임을 내려다본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 멈추고 별이 맞는지 다시 살핀다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":29,"name":"하늘빛 호수","description":"하늘빛 물이 얼음과 섞여 동동 떠다닌다. 입김이 하얗게 나온다. 뱃머리 앞쪽 물이 얼어붙어 있다. 그 아래로 물 흐르는 소리가 난다.","law":"뱃머리를 막은 얼음은 노 끝으로 한 번씩 내리쳐 금을 낸다. 금이 뱃머리 너비만큼 갈라지면 더 치지 않고 뱃머리로 밀고 들어간다. 금이 모자랄 때 밀어붙이거나, 다 갈라진 뒤에 더 내리치지 않는다. 얼음 밑으로 검은 것이 지나가면 노를 든 채 지나가기를 기다린 뒤에 다시 친다. 얼음 위에 올라서거나, 손을 넣거나, 조각을 배에 들이지 않는다.","hints":["굳은 문은 두드리되, 아래로 손님이 지나거든 손을 멈추게."],"rumors":["노 끝으로 한 번씩. 다 갈라지면 밀고 들기. 밑으로 지나가면 멈춤."],"hex":"#c1d6e4","randomRules":"· {N}: 2 / 3 중 하나. 얼음이 갈라지는 데 필요한 내리침 수다. 입장할 때 정하고, 화면에는 숫자로 드러내지 않는다. 시작 장면과 검은 것의 출현 여부를 정한 뒤 필수 행동에 맞춰 체류 상한을 최소 {N}+2턴, 최대 6턴으로 정한다. 검은 것 장면으로 시작해 이미 한 번 내리친 경우에는 그만큼 필요한 행동 수를 줄여 센다.\n· \"검은 것\" 장면은 {N}이 2일 때만, 첫 내리침 뒤에 절반의 확률로 나온다.\n· \"금이 갔다\" 장면으로 시작하면 이미 한 번 친 것으로 센다. \"검은 것\" 장면으로 시작하면 {N}을 2로 정하고, 이미 한 번 친 것으로 센다.\n(예시) {N}=3 → 첫 장면에서 한 번, 금이 간 장면에서 두 번 쳐야 갈라진 장면이 나온다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"뱃머리 앞에 얼음이 깔려 있다. 금은 아직 없다.","choices":[{"text":"노 끝으로 얼음을 한 번 내리친다","result":"→ 얼음에 금이 간다. “얼음에 금이 갔다. 아직 뱃머리 너비에 못 미친다.”로. ({N}이 2라면 절반의 확률로 “얼음 밑으로 무언가 지나간다. 얼음 아래가 가려진다.”로.)","pass":false,"death":false,"targets":[1,2]},{"text":"얼음 위에 올라서서 밟아 깬다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃머리로 밀어붙인다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"얼음이 녹기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"얼음에 금이 갔다. 아직 뱃머리 너비에 못 미친다.","choices":[{"text":"한 번 더 내리친다","result":"→ 금이 번진다. 내리친 횟수가 {N}에 못 미치면 “얼음에 금이 갔다. 아직 뱃머리 너비에 못 미친다.”로 다시. {N}에 닿으면 “금이 뱃머리 너비만큼 갈라졌다. 얼음이 조금씩 벌어진다.”로.","pass":false,"death":false,"targets":[1,3]},{"text":"뱃머리로 밀어붙인다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"금 사이에 손을 넣어 벌린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"얼음 밑으로 무언가 지나간다. 얼음 아래가 가려진다.","choices":[{"text":"노를 든 채 지나가기를 기다린다","result":"→ 그것이 멀어진다. 금 아래가 다시 하얗다. “얼음에 금이 갔다. 아직 뱃머리 너비에 못 미친다.”로.","pass":false,"death":false,"targets":[1]},{"text":"지나가기 전에 내리친다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"금 사이로 밑을 들여다본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"금이 뱃머리 너비만큼 갈라졌다. 얼음이 조금씩 벌어진다.","choices":[{"text":"뱃머리를 밀고 들어간다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"한 번 더 내리친다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"떨어진 얼음 조각을 건져 배에 싣는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":30,"name":"고동빛 호수","description":"물이 고동빛이다. 물 위로 신발이 한 짝씩 떠 온다. 크기도 모양도 제각각이다. 짝이 맞는 것은 하나도 없다.","law":"물 위로 떠 오는 신발은 물 위를 걷던 것이 벗어 두고 간 것이다. 신발 앞코가 가리키는 쪽으로 그것이 걸어갔다. 그쪽으로는 가지 않고 반대쪽으로 저어 비켜 간다. 앞코가 우리 배를 가리키면 그것이 이쪽으로 오는 중이다. 그것과 부딪히지 않게 뒤로 저어 물러난다. 신발은 건지지 않는다. 신발이 더 오지 않으면 앞쪽으로 젓는다.","hints":["벗어 둔 걸음은 아직 길을 간다네. 남의 걸음엔 끼지 말게."],"rumors":["신발 코 반대로 비키기. 코가 이쪽이면 뒤로. 신발은 줍지 않기."],"hex":"#d7a180","randomRules":"· {N}: 3 / 4 중 하나. 마지막 장면 전까지 넘겨야 하는 신발 장면 수다. 입장할 때 정하고 화면에는 드러내지 않는다.\n· {자리}: 왼쪽 / 뱃머리 앞 / 오른쪽 중 하나. 신발이 떠 있는 자리다. 판단과는 상관없는 값이다. 장면이 나올 때마다 새로 정한다.\n· {앞코}: 왼쪽 / 오른쪽 / 우리 배 중 하나. 장면이 나올 때마다 새로 정한다. {앞코}가 왼쪽이면 오른쪽으로, 오른쪽이면 왼쪽으로 비켜 가는 것이 정답이다.\n· {신발}: 끈이 풀린 / 굽이 닳은 / 아주 작은 / 진흙이 말라붙은 / 앞코가 해진 중 하나. 장면이 나올 때마다 새로 정하며, 판단과는 상관없다.\n· 앞코가 옆을 가리키는 장면과 우리 배를 가리키는 장면은 한 호수에서 각각 한 번 이상 나온다. 우리 배를 가리키는 장면은 연달아 나오지 않는다.\n· 한 호수에서 {자리}와 정답 쪽이 같은 장면이 한 번 이상 나온다. (왼쪽에 떠 있는 신발의 앞코가 오른쪽을 가리키면, 신발이 있는 왼쪽으로 비켜 가는 것이 정답이다.)\n(예시) {N}=3 → “오른쪽에 끈이 풀린 신발 한 짝이 떠 있다. 앞코가 오른쪽을 향해 있다.”는 왼쪽으로 비켜 간다. “뱃머리 앞에 아주 작은 신발 한 짝이 떠 있다. 앞코가 우리 배를 향해 있다.”는 뒤로 저어 물러난다. “왼쪽에 굽이 닳은 신발 한 짝이 떠 있다. 앞코가 오른쪽을 향해 있다.”는 왼쪽으로 비켜 간다. 그러면 마지막 장면이 나온다.\n \n[제작자 체류 판정]\n· 통과까지 필요한 선택은 {N}+1회다(신발 장면 {N} + 마지막 1). 체류 상한은 {N}+1~6턴에서 정한다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"{자리}에 {신발} 신발 한 짝이 떠 있다. 앞코가 {앞코}를 향해 있다.","choices":[{"text":"왼쪽으로 저어 비켜 간다","result":"→ ({앞코}가 오른쪽일 때) 신발이 뱃전에서 멀어진다. 앞코는 여전히 같은 쪽을 향해 있다. 넘긴 장면이 {N}에 못 미치면 다른 신발 장면으로. {N}에 닿으면 “신발이 더는 떠 오지 않는다. 앞쪽 물빛이 다르다.”로.\n→ (그 밖의 경우) 즉사.","pass":false,"death":false,"targets":[1]},{"text":"오른쪽으로 저어 비켜 간다","result":"→ ({앞코}가 왼쪽일 때) 신발이 뱃전에서 멀어진다. 앞코는 여전히 같은 쪽을 향해 있다. 넘긴 장면이 {N}에 못 미치면 다른 신발 장면으로. {N}에 닿으면 “신발이 더는 떠 오지 않는다. 앞쪽 물빛이 다르다.”로.\n→ (그 밖의 경우) 즉사.","pass":false,"death":false,"targets":[1]},{"text":"뒤로 저어 물러난다","result":"→ ({앞코}가 우리 배일 때) 신발이 우리 배가 비켜 준 자리를 지나 천천히 멀어진다. 지나가는 동안 아무 소리도 나지 않는다. 넘긴 장면이 {N}에 못 미치면 다른 신발 장면으로. {N}에 닿으면 “신발이 더는 떠 오지 않는다. 앞쪽 물빛이 다르다.”로.\n→ (그 밖의 경우) 즉사.","pass":false,"death":false,"targets":[1]},{"text":"신발을 건져 올린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"신발이 더는 떠 오지 않는다. 앞쪽 물빛이 다르다.","choices":[{"text":"앞쪽으로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"신발이 간 쪽으로 저어 간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뒤로 저어 물러난다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"지나온 물을 돌아본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":31,"name":"자줏빛 호수","description":"물이 자줏빛이다. 수면이 쟁반처럼 한쪽으로 들렸다가 내려앉는다. 물 끝이 자꾸 비스듬하다. 배 한가운데에 나무 궤짝 하나가 실려 있다.","law":"물이 아니라 배를 본다. 배가 한쪽으로 쏠리면 궤짝을 반대쪽으로 옮긴다. 궤짝을 물에 버리지 않는다. 물이 기울었는데 배는 기울지 않으면 아무것도 옮기지 않고 젓는다. 물이 반듯해지면 궤짝을 가운데로 되돌린 뒤 젓는다.","hints":["물은 속여도 배는 못 속인다네."],"rumors":["물 말고 배. 쏠린 반대로 궤짝. 배가 멀쩡하면 그대로. 반듯하면 가운데."],"hex":"#79537a","randomRules":"· {N}: 2 / 3 중 하나. 물이 기우는 횟수다. 입장할 때 정하고, 화면에는 숫자로 드러내지 않는다. 궤짝을 가운데로 되돌리고 통과하는 행동까지 필요하므로 체류 상한은 {N}+2~6턴 사이에서 정한다.\n· {낮은 쪽}: 왼쪽 / 오른쪽 중 하나. 기우는 장면이 나올 때마다 새로 정한다. {높은 쪽}은 그 반대다.\n· {궤짝 쪽}: 궤짝이 지금 놓인 자리다. 입장할 때는 가운데이고, 옮길 때마다 바뀐다. 랜덤 값이 아니라 기록해 두는 값이다.\n· {반대쪽}: {궤짝 쪽}의 반대.\n· 기우는 장면을 고르는 법:\n\n{궤짝 쪽}이 가운데이거나 {낮은 쪽}과 같으면 \"배도 쏠린다\" 장면이나 선원 장면이 나온다.\n{궤짝 쪽}이 {높은 쪽}과 같으면 \"배는 기울지 않는다\" 장면이 나온다.\n첫 장면은 궤짝이 가운데이므로 항상 쏠리는 장면이다.\n(예시) 처음에 물이 왼쪽으로 기울어 궤짝을 오른쪽으로 옮겼다. 다음에 또 왼쪽으로 기울면 배는 기울지 않으니 그대로 젓는다. 오른쪽으로 기울면 배가 오른쪽으로 쏠리니 궤짝을 왼쪽으로 옮긴다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 단, 기우는 장면은 {궤짝 쪽}에 따라 고른다. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"물이 {낮은 쪽}으로 기운다. 배도 {낮은 쪽}으로 쏠린다.","choices":[{"text":"궤짝을 {높은 쪽} 뱃전 곁으로 옮긴다","result":"→ 배가 바로 선다. 물이 기운 횟수가 {N}에 못 미치면 다른 기우는 장면 중 하나로. {N}에 닿으면 “물이 반듯하게 눕는다. 배가 {궤짝 쪽}으로 쏠린다.”로.","pass":false,"death":false,"targets":[2]},{"text":"내가 {높은 쪽}으로 옮겨 앉는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"{낮은 쪽} 뱃전을 붙잡고 버틴다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"궤짝을 물에 밀어 넣는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물이 {낮은 쪽}으로 기운다. 배는 기울지 않는다.","choices":[{"text":"아무것도 옮기지 않고 젓는다","result":"→ 물이 배 밑을 비스듬히 지나간다. 물이 기운 횟수가 {N}에 못 미치면 다른 기우는 장면 중 하나로. {N}에 닿으면 “물이 반듯하게 눕는다. 배가 {궤짝 쪽}으로 쏠린다.”로.","pass":false,"death":false,"targets":[2]},{"text":"궤짝을 가운데로 옮긴다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"궤짝을 {낮은 쪽}으로 옮긴다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 거두고 물이 고르기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물이 반듯하게 눕는다. 배가 {궤짝 쪽}으로 쏠린다.","choices":[{"text":"궤짝을 가운데로 옮긴다","result":"→ “물도 배도 반듯하다. 물길이 곧게 펴졌다.”로.","pass":false,"death":false,"targets":[3]},{"text":"궤짝을 {반대쪽}으로 옮긴다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"쏠린 채로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"궤짝을 물에 밀어 넣는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물도 배도 반듯하다. 물길이 곧게 펴졌다.","choices":[{"text":"젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"궤짝을 다시 한쪽으로 옮겨 둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"물이 다시 기울기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":32,"name":"노을빛 호수","description":"물이 노을빛이다. 해가 뱃머리 앞 물 끝에 반쯤 걸려 있다. 그 아래로 물빛이 갈리는 선이 보인다. 노를 한 번 저었다. 선이 한 번 멀어졌다.","law":"물빛이 갈리는 선은 바라볼수록 물러난다. 뱃머리 쪽을 보지 않고, 고물 쪽으로 돌아앉아 등으로 다가가듯 젓는다. 눈을 감고 젓지 않는다. 등 뒤에서 무슨 말이 들려도 돌아보거나 대답하지 않는다. 고물 너머에 선이 보여도 배 둘레 물이 아직 노을빛이면 지난 것이 아니니 그대로 젓는다. 배 둘레 물빛이 바뀐 뒤에야 바로 돌아앉아 앞으로 젓는다.","hints":["저무는 것은 눈을 주면 달아난다네. 발치 물이 바뀌기 전엔 고쳐 앉지 말게."],"rumors":["등 돌려 앉아 노. 뒤에서 불러도 모른 척. 발치 물빛이 바뀌면 앞으로."],"hex":"#d98463","randomRules":"· {N}: 2 / 3 중 하나. 첫 장면 뒤에 돌아앉은 채 버텨야 하는 장면 수다. 입장할 때 정하고, 화면에는 드러내지 않는다. 첫 장면과 마지막 통과 선택을 포함해 필요한 턴은 {N}+2턴이므로, 체류 상한은 그 값부터 6턴 사이에서 정한다.\n· {말}: “다 왔다.” / “앞을 봐.” / “조금만 더 왼쪽.” 중 하나. 등 뒤 목소리 장면이 나올 때마다 새로 정한다.\n· 첫 장면은 항상 “해가 뱃머리 앞 물 끝에 걸려 있다…” 장면이다.\n· 그 뒤로는 목소리·선원·가짜 선 장면 중 하나가 나온다. 바르게 넘기면 하나를 센다. 센 수가 {N}에 닿으면 “배 둘레 물이…” 장면으로 넘어간다.\n· 가짜 선 장면은 한 호수에서 한 번만 나온다.\n(예시) {N}=2 → 첫 장면, 목소리 장면, 가짜 선 장면을 차례로 바르게 넘기면 마지막 장면이 나온다.\n \n[제작자 체류 판정]\n· 통과까지 필요한 선택은 {N}+2회다(첫 장면 1 + 버티는 장면 {N} + 마지막 1). 체류 상한은 {N}+2~6턴에서 정한다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 단, 첫 장면은 고정. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"해가 뱃머리 앞 물 끝에 걸려 있다. 선이 그 아래 있다. 저을수록 멀어진다.","choices":[{"text":"고물 쪽으로 돌아앉아 젓는다","result":"→ 해가 등 뒤로 넘어간다. 목덜미가 따뜻하다. 다른 장면 중 하나로.","pass":false,"death":false,"targets":[]},{"text":"선을 바라보며 힘껏 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"눈을 감고 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 거두고 선이 다가오기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"등 뒤에서 누군가 말한다. ‘{말}’","choices":[{"text":"대답하지 않고 그대로 젓는다","result":"→ 목소리가 노을 속으로 흩어진다. 센 수가 {N}에 못 미치면 다른 장면 중 하나로. {N}에 닿으면 “배 둘레 물이 다른 빛으로 바뀌었다. 고물 너머로 노을빛 물과 선이 멀어진다.”로.","pass":false,"death":false,"targets":[4]},{"text":"어깨 너머로 돌아본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"\"누구냐\"고 묻는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 멈추고 귀를 기울인다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"같이 탄 선원이 뱃머리 쪽으로 돌아앉는다. 눈을 가늘게 뜬다.","choices":[{"text":"선원을 고물 쪽으로 돌려 앉히고 젓는다","result":"→ 선원이 고물 쪽을 보고 앉아 다시 노를 잡는다. 센 수가 {N}에 못 미치면 다른 장면 중 하나로. {N}에 닿으면 “배 둘레 물이 다른 빛으로 바뀌었다. 고물 너머로 노을빛 물과 선이 멀어진다.”로.","pass":false,"death":false,"targets":[4]},{"text":"선원이 보게 둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선원이 보는 쪽을 함께 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선원에게 무엇이 보이냐고 묻는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"고물 너머에 물빛이 갈리는 선이 보인다. 배 둘레 물은 아직 노을빛이다.","choices":[{"text":"그대로 젓는다","result":"→ 선이 노을에 번져 지워진다. 센 수가 {N}에 못 미치면 다른 장면 중 하나로. {N}에 닿으면 “배 둘레 물이 다른 빛으로 바뀌었다. 고물 너머로 노을빛 물과 선이 멀어진다.”로.","pass":false,"death":false,"targets":[4]},{"text":"앞으로 돌아앉아 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"선이 있는 쪽으로 거슬러 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 멈추고 선을 지켜본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"배 둘레 물이 다른 빛으로 바뀌었다. 고물 너머로 노을빛 물과 선이 멀어진다.","choices":[{"text":"앞으로 돌아앉아 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"고물 쪽을 본 채 계속 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"멀어지는 선을 지켜보며 노를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노을빛 물로 다시 저어 간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":33,"name":"민트빛 호수","description":"물이 민트빛으로 일렁인다. 바람이 없다. 물 위엔 우리 배뿐이다. 그런데 어디선가 물결이 밀려와 뱃전을 친다.","law":"아무것도 지나가지 않았는데 물결이 밀려온다. 물결은 늘 뱃머리로 받는다. 옆구리나 고물로 받지 않고, 피해 달아나지 않는다. 앞에서 오면 뱃머리를 돌리지 않는다. 물결이 온 쪽을 살피거나 부르지 않는다. 물결이 그친 뒤 남은 자국은 따라가지 않고 앞쪽으로 젓는다.","hints":["빈 데서 오는 손님은 이마로 맞게."],"rumors":["물결은 뱃머리로. 피하지 않기. 자국은 따르지 않기."],"hex":"#dac46e","randomRules":"· {쪽}: 왼쪽 / 오른쪽 / 뒤쪽 중 하나. 옆·뒤 물결 장면이 나올 때마다 새로 정한다.\n· {N}: 2 / 3 중 하나. 받아 넘겨야 하는 물결 수다. 입장할 때 정하고, 화면에는 드러내지 않는다.\n· 옆·뒤 물결 장면은 한 호수에서 반드시 한 번 나온다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"{쪽}에서 물결이 밀려온다. 그쪽 물 위엔 아무것도 없다.","choices":[{"text":"뱃머리를 {쪽}으로 돌려 물결을 받는다","result":"→ 배가 물결을 타고 넘는다. 받은 물결이 {N}에 못 미치면 다른 물결 장면 중 하나로. {N}에 닿으면 “물결이 그쳤다. 물결이 온 쪽으로 긴 자국이 남아 있다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[2]},{"text":"그대로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"물결을 피해 반대쪽으로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"물결이 온 쪽에 대고 누구냐고 부른다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"앞쪽에서 물결이 밀려온다. 그쪽 물 위엔 아무것도 없다.","choices":[{"text":"뱃머리를 그대로 두고 물결을 받는다","result":"→ 배가 물결을 타고 넘는다. 받은 물결이 {N}에 못 미치면 다른 물결 장면 중 하나로. {N}에 닿으면 “물결이 그쳤다. 물결이 온 쪽으로 긴 자국이 남아 있다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[2]},{"text":"뱃머리를 비스듬히 돌려 받는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"물결을 피해 뒤로 물러난다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"물결 너머를 살피려 일어선다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물결이 그쳤다. 물결이 온 쪽으로 긴 자국이 남아 있다. 앞쪽 물빛이 다르다.","choices":[{"text":"앞쪽 물빛으로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"자국을 따라 저어 간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"자국이 어디서 시작됐는지 살핀다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"물결이 다시 오는지 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":34,"name":"새벽빛 호수","description":"물이 새벽처럼 반짝인다. 물 위에는 손바닥만 한 나무 표식들이 일정한 간격으로 떠 있다. 표식마다 놋쇠 종이 매달렸다. 물살이 밀려올 때마다 어떤 종은 울고, 어떤 종은 입을 다문다.","law":"나무 표식에 달린 종은 물에 흔들려야 운다.","hints":["물 위의 가객 중엔 버릇을 지키는 이만 길벗이라네."],"rumors":["흔들려 울거나 멎어 조용하면 곁으로. 그 반대면 멀리. 종엔 손대지 않기."],"hex":"#adc0d4","randomRules":"· {N}: 2 / 3 중 하나. 지나야 하는 나무 표식 수다. 입장할 때 정하고, 화면에는 드러내지 않는다.\n· {길잡이 모습}: \"물결에 흔들리며 종이 운다\" / \"멎은 채 종도 조용하다\" 중 하나. 장면이 나올 때마다 새로 정한다.\n· {아닌 모습}: \"흔들리지 않는데 종이 운다\" / \"물결에 흔들리는데 종이 울지 않는다\" 중 하나. 장면이 나올 때마다 새로 정한다.\n· 길잡이 장면과 아닌 장면은 한 호수에서 각각 한 번 이상 나온다.\n(예시) {N}=2 → 앞쪽 나무 표식이 흔들리는데 종이 울지 않으면 멀리 돌아가고, 다음 나무 표식이 멎은 채 조용하면 곁으로 지나간다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"앞쪽에 나무 표식 하나가 떠 있다. {길잡이 모습}.","choices":[{"text":"나무 표식 곁으로 지나간다","result":"→ 뱃전을 스친 물결에 종이 한 번 운다. 지난 나무 표식이 {N}에 못 미치면 다른 나무 표식 장면 중 하나로. {N}에 닿으면 “나무 표식 줄이 끝났다. 앞쪽 물빛이 다르다. 뒤에서 종 하나가 운다.”로.","pass":false,"death":false,"targets":[2]},{"text":"나무 표식을 멀리 돌아간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"나무 표식에 배를 대고 종을 살핀다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"멈춰서 종소리를 듣는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"앞쪽에 나무 표식 하나가 떠 있다. {아닌 모습}.","choices":[{"text":"나무 표식을 멀리 돌아간다","result":"→ 나무 표식이 뒤로 멀어진다. 종은 그대로다. 지난 나무 표식이 {N}에 못 미치면 다른 나무 표식 장면 중 하나로. {N}에 닿으면 “나무 표식 줄이 끝났다. 앞쪽 물빛이 다르다. 뒤에서 종 하나가 운다.”로.","pass":false,"death":false,"targets":[2]},{"text":"나무 표식 곁으로 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"종에 손을 뻗는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"나무 표식을 향해 누구냐고 부른다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"나무 표식 줄이 끝났다. 앞쪽 물빛이 다르다. 뒤에서 종 하나가 운다.","choices":[{"text":"젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"돌아본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"울린 나무 표식이 어느 것인지 살피러 돌아간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"종소리가 멎기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":35,"name":"두 달 호수","description":"물이 아카시아빛이다. 하늘에도 물에도 똑같은 달이 떠 있다. 어느 쪽이 먼저 떴는지 본 사람이 없다.","law":"하늘에도 물에도 똑같은 달이 떠 있다. 둘 중 움직이는 달은 달이 아니다. 한쪽 달이 움직이면 움직이지 않은 달 쪽으로 젓고, 움직인 달은 눈으로 좇지 않는다. 물의 달이 하늘의 달 바로 아래로 와서 둘이 위아래로 꼭 맞으면 어느 쪽인지 알 수 없으니 젓기를 멈춘다. 달 하나가 사라지면 남은 달 쪽으로 젓는다.","hints":["위아래 두 얼굴 중 하나는 얼굴만 빌린 것이라네. 먼저 걸음을 떼는 쪽을 믿지 말게."],"rumors":["움직인 달 말고 가만한 달로. 위아래 꼭 맞으면 멈춤. 하나 남으면 그쪽."],"hex":"#9b8cba","randomRules":"· {N}: 3 / 4 중 하나. 마지막 장면 전까지 넘겨야 하는 달 장면 수다. 입장할 때 정하고 화면에는 드러내지 않는다.\n· {하늘 쪽}, {물 쪽}: 왼쪽 / 앞쪽 / 오른쪽 중 서로 다른 둘이다. 장면이 나올 때마다 새로 정한다. 두 달이 늘 다른 쪽에 있으므로 물의 달은 하늘의 달이 비친 것이 아니다.\n· {하늘 움직임}: “하늘의 달이 조금 낮아진다.” / “하늘의 달이 물 끝 쪽으로 기운다.” 중 하나.\n· {물 움직임}: “물의 달이 배 쪽으로 미끄러져 온다.” / “물의 달이 물 위에서 자리를 옮긴다.” 중 하나.\n· 하늘이 움직이는 장면, 물이 움직이는 장면, 꼭 맞는 장면은 한 호수에서 각각 한 번 이상 나온다. 같은 종류는 연달아 나오지 않는다.\n· {사라진 달}: 마지막 장면 직전에 움직였던 달이다. 직전 장면이 꼭 맞는 장면이었다면 그 앞에 움직인 달로 정한다.\n(예시) {N}=3 → “하늘의 달은 왼쪽, 물의 달은 오른쪽에 떠 있다. 물의 달이 배 쪽으로 미끄러져 온다.”에서는 하늘의 달 쪽으로 젓는다. “물의 달이 하늘의 달 바로 아래로 왔다…”에서는 젓기를 멈춘다. “하늘의 달은 앞쪽, 물의 달은 왼쪽에 떠 있다. 하늘의 달이 조금 낮아진다.”에서는 물의 달 쪽으로 젓는다. 마지막 장면에서는 하늘의 달이 사라지니 물의 달 쪽으로 젓는다.\n\n[제작자 체류 판정]\n· 통과까지 필요한 선택은 {N}+1회다(달 장면 {N} + 마지막 1). 체류 상한은 {N}+1~6턴에서 정한다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"하늘의 달은 {하늘 쪽}, 물의 달은 {물 쪽}에 떠 있다. {하늘 움직임}","choices":[{"text":"물의 달 쪽으로 젓는다","result":"→ 하늘의 달이 멈칫하더니 제자리로 돌아간다. 넘긴 장면이 {N}에 못 미치면 다른 달 장면으로. {N}에 닿으면 마지막 장면으로.","pass":false,"death":false,"targets":[]},{"text":"하늘의 달 쪽으로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"젓기를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"움직인 달을 끝까지 지켜본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"하늘의 달은 {하늘 쪽}, 물의 달은 {물 쪽}에 떠 있다. {물 움직임}","choices":[{"text":"하늘의 달 쪽으로 젓는다","result":"→ 물의 달이 멈칫하더니 제자리로 돌아간다. 넘긴 장면이 {N}에 못 미치면 다른 달 장면으로. {N}에 닿으면 마지막 장면으로.","pass":false,"death":false,"targets":[]},{"text":"물의 달 쪽으로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"젓기를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"움직인 달을 끝까지 지켜본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물의 달이 하늘의 달 바로 아래로 왔다. 둘이 위아래로 꼭 맞는다.","choices":[{"text":"젓기를 멈춘다","result":"→ 물의 달이 천천히 미끄러져 다시 자리를 옮긴다. 넘긴 장면이 {N}에 못 미치면 다른 달 장면으로. {N}에 닿으면 마지막 장면으로.","pass":false,"death":false,"targets":[]},{"text":"하늘의 달 쪽으로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"물의 달 쪽으로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"두 달을 번갈아 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"{사라진 달}이 사라졌다. 남은 달 하나만 떠 있다. 그 아래 물빛이 다르다.","choices":[{"text":"남은 달 쪽으로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"달이 사라진 자리로 저어 간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"젓기를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"사라진 달을 찾아 둘러본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":36,"name":"메아리 호수","description":"물이 푸크시아빛이다. 사방이 트여 있는데 물 끝이 보이지 않는다. 배가 나아가지 못하고 물 위에서 천천히 돈다. 뱃전에 손이 닿자 작은 소리가 물 위로 멀리 퍼진다.","law":"뱃전을 손으로 한 번 두드리면 물 끝에서 같은 소리가 돌아온다.","hints":["물 끝은 물음을 되받아 준다네. 둘이 대꾸하거든 늦은 쪽을 믿게."],"rumors":["한 번 두드리고 돌아온 쪽으로. 둘이면 늦은 쪽. 겹쳐 오면 그만 두드리기."],"hex":"#bd459b","randomRules":"· {물 끝 쪽}: 왼쪽 / 앞쪽 / 오른쪽 중 하나. 배가 물 위에서 돌기 때문에 소리가 돌아오는 장면마다 새로 정한다.\n· {다른 쪽}: {물 끝 쪽}을 뺀 둘 중 하나.\n· {가까운 쪽}: {물 끝 쪽}을 뺀 둘 중 하나. \"소리 둘\" 장면에서 쓴다.\n· {N}: 2 / 3 중 하나. 물 끝에 닿기 전까지 넘겨야 하는 장면 수다. 입장할 때 정하고, 화면에는 드러내지 않는다. 첫 두드림과 마지막 통과 선택을 포함해 {N}+2턴이 필요하므로, 체류 상한은 그 값부터 6턴 사이에서 정한다.\n· {지연}: 넘긴 수에 따라 \"한참 뒤에\" → \"조금 뒤에\" → \"금방\" 순으로 짧아진다.\n· 첫 장면은 항상 \"사방이 조용하다\" 장면이다.\n· \"소리 둘\" 장면은 한 호수에서 반드시 한 번, 한 번만 나온다.\n(예시) {N}=2 → 두드림 → \"한참 뒤에 왼쪽에서\" 한 번 → 왼쪽으로 젓고 다시 두드림 → \"곧바로 앞쪽에서 한 번, 조금 뒤에 오른쪽에서 한 번\" → 오른쪽으로 젓고 다시 두드림 → 물 끝 장면.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 단, 첫 장면은 고정. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"사방이 조용하다. 어느 쪽에도 물 끝이 보이지 않는다.","choices":[{"text":"뱃전을 한 번 두드린다","result":"→ 소리가 물 위로 멀어진다. 다른 장면 중 하나로.","pass":false,"death":false,"targets":[]},{"text":"소리쳐 불러 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"아무 쪽으로나 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"물 끝이 보일 때까지 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"{지연} {물 끝 쪽}에서 같은 소리가 한 번 돌아온다.","choices":[{"text":"{물 끝 쪽}으로 젓다가 다시 뱃전을 한 번 두드린다","result":"→ 소리가 물 위로 멀어진다. 넘긴 장면이 {N}에 못 미치면 다른 장면 중 하나로. {N}에 닿으면 “두드리자마자 앞쪽에서 소리가 겹쳐 돌아온다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[3]},{"text":"{다른 쪽}으로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"돌아온 소리를 향해 소리쳐 답한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃전을 거듭 두드려 확인한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"곧바로 {가까운 쪽}에서 한 번, {지연} {물 끝 쪽}에서 한 번 소리가 돌아온다.","choices":[{"text":"{물 끝 쪽}으로 젓다가 다시 뱃전을 한 번 두드린다","result":"→ {가까운 쪽}에서 무언가 물을 가르는 소리가 멀어진다. 넘긴 장면이 {N}에 못 미치면 다른 장면 중 하나로. {N}에 닿으면 “두드리자마자 앞쪽에서 소리가 겹쳐 돌아온다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[3]},{"text":"{가까운 쪽}으로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"{가까운 쪽}에 무엇이 있는지 살핀다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃전을 거듭 두드려 확인한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"두드리자마자 앞쪽에서 소리가 겹쳐 돌아온다. 앞쪽 물빛이 다르다.","choices":[{"text":"더 두드리지 않고 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"한 번 더 두드려 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"소리가 멎기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"소리쳐 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":37,"name":"진달래빛 호수","description":"물이 진달래빛이다. 어디선가 아이 같은 목소리가 웃는다. 목소리 주인은 어디에도 보이지 않는다.","law":"어디선가 아이 같은 목소리가 수를 센다. 수를 세는 동안 배 안에 몸을 낮춰 숨는다. “다 숨었니?” 하고 물어도 대답하지 않는다. 찾았다거나 나와도 된다는 말이 들려도 일어나지 않는다. “못 찾겠다.” 하는 말이 들려야 그제야 몸을 일으켜 젓는다.","hints":["셈이 끝나기 전에 그늘로 들게. 그만두는 말이 들릴 때까지는 그늘에 있게."],"rumors":["세는 동안 숨기. 물으면 침묵, 찾았다 해도 그대로. 못 찾겠다에 일어나기."],"hex":"#965f45","randomRules":"· {센 수}: 다섯 / 일곱 / 열 중 하나. 입장할 때 정한다. 세는 장면에는 “하나, 둘, 셋……{센 수}.”로 쓴다. 판단과는 상관없다.\n· {M}: 0 / 1 중 하나. 거짓 말 장면이 나오는 수다. 입장할 때 정하고 화면에는 드러내지 않는다.\n· {거짓 말}: “찾았다.” / “거기 있는 거 다 보여.” / “이제 나와도 돼.” 중 하나. 거짓 말 장면이 나올 때 정한다.\n· 장면 순서: 첫 장면은 항상 세는 장면이다. 그다음 “다 숨었니?” 장면과 거짓 말 장면({M}=1일 때)이 순서를 섞어 나온다. 그 뒤에 마지막 장면이 나온다.\n(예시) {M}=1 → 세는 장면에서 숨는다. “이제 나와도 돼.”에도 숨은 채 움직이지 않는다. “다 숨었니?”에 대답하지 않는다. “못 찾겠다.”가 들리면 일어나 젓는다.\n \n[제작자 체류 판정]\n· 통과까지 필요한 선택은 {M}+3회다(세기 1 + 다 숨었니 1 + 거짓 말 {M} + 마지막 1). 체류 상한은 {M}+3~6턴에서 정한다.","sceneHeader":"[장면 순서: 세는 장면 → 순서가 섞인 “다 숨었니?” 장면과 거짓 말 장면 → 마지막 장면. 선택지 순서는 매번 섞는다]","scenes":[{"text":"어디선가 아이 같은 목소리가 수를 센다. ‘하나, 둘, 셋……{센 수}.’","choices":[{"text":"배 안에 몸을 낮춰 숨는다","result":"→ 뱃전이 머리 위를 가린다. 세는 소리가 그친다. 다음 장면으로.","pass":false,"death":false,"targets":[]},{"text":"그대로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"목소리가 나는 쪽을 둘러본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"같이 수를 센다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"목소리가 묻는다. ‘다 숨었니?’","choices":[{"text":"숨은 채 대답하지 않는다","result":"→ 목소리가 한동안 조용하다. 아직 나오지 않은 장면이 있으면 그 장면으로, 없으면 마지막 장면으로.","pass":false,"death":false,"targets":[]},{"text":"“다 숨었다”고 대답한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"몸을 일으켜 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"더 깊이 숨으려 자리를 옮긴다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"뱃전 바로 너머에서 목소리가 말한다. ‘{거짓 말}’","choices":[{"text":"숨은 채 움직이지 않는다","result":"→ 목소리가 뱃전을 따라 한 바퀴 돌고 멀어진다. 아직 나오지 않은 장면이 있으면 그 장면으로, 없으면 마지막 장면으로.","pass":false,"death":false,"targets":[]},{"text":"몸을 일으킨다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"“어디?” 하고 묻는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃전 밖을 내다본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"멀어진 목소리가 말한다. ‘못 찾겠다.’ 앞쪽 물빛이 다르다.","choices":[{"text":"몸을 일으켜 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"숨은 채 그대로 있는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"“여기 있었다”고 대답한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"목소리가 간 쪽을 돌아본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":38,"name":"흐린 호수","description":"물이 온통 흐린빛이다. 앞쪽에 그물 하나가 떨어진다. 던진 배는 보이지 않는다.","law":"그물은 같은 자리에 두 번 떨어지지 않는다. 그러니 그물이 막 떨어진 자리는 들어가도 된다. 같은 자리에 또 떨어졌다면 그것은 그물이 아니니 멀어진다. 그물이 떨어진 자리에 두 번 들어가면 흐린 물이 걷힌다.","hints":["한 번 젖은 자리는 다시 젖지 않는다네."],"rumors":["막 떨어진 자리엔 들기. 같은 자리에 또 떨어지면 멀어지기. 두 번 들면 걷힘."],"hex":"#8b9398","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다. 단, “그 자리 한가운데로…” 장면은 한 호수에서 한 번만 나온다]","scenes":[{"text":"그물이 떨어진 자리에 물살이 둥글게 퍼진다. 그물은 천천히 가라앉는다.","choices":[{"text":"그물이 떨어진 자리로 들어간다","result":"→ 그물이 뱃전 아래로 가라앉는다. 물이 한 겹 맑아진다. 첫 번째라면 앞쪽에 그물이 또 떨어진다. “그물이 떨어진 자리에 물살이 둥글게 퍼진다. 그물은 천천히 가라앉는다.”로 다시, 또는 “그 자리 한가운데로 그물이 또 떨어졌다. 물결이 겹쳐 퍼진다.”로. 두 번째라면 “흐린 물이 걷히고 바닥이 보인다. 더 떨어지는 것은 없다.”로.","pass":false,"death":false,"targets":[0,1,2]},{"text":"그물 가장자리를 따라간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"자리에서 멀어진다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"그 자리 한가운데로 그물이 또 떨어졌다. 물결이 겹쳐 퍼진다.","choices":[{"text":"자리에서 멀어진다","result":"→ 두 그물이 나란히 가라앉는다. 가라앉은 자리가 다시 흐려진다. “그물이 떨어진 자리에 물살이 둥글게 퍼진다. 그물은 천천히 가라앉는다.”로.","pass":false,"death":false,"targets":[0]},{"text":"그물이 떨어진 자리로 들어간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"그물 가장자리를 따라간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"흐린 물이 걷히고 바닥이 보인다. 더 떨어지는 것은 없다.","choices":[{"text":"젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"가라앉은 그물을 건져 올린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"그물이 더 떨어지기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":39,"name":"춘유록빛 호수","description":"물이 춘유록빛이다. 물 위에 유리병이 하나씩 떠 있다. 어째선지 병은 모두 비어 있고, 물결에 천천히 흔들린다.","law":"마개가 열린 채 떠 있는 유리병은 마개를 닫아 준다. 마개가 닫힌 병은 건드리지 않고 그대로 젓는다. 금이 간 병은 병이 있는 쪽의 반대쪽으로 비켜 간다. 병이 모두 흘러가면 병이 있던 쪽을 돌아보지 않고 앞쪽으로 젓는다.","hints":["빈 병은 입을 열어 두면 무언가 들어앉는다네."],"rumors":["열린 병은 닫기, 닫힌 병은 두기, 금 간 병은 반대로 비키기."],"hex":"#608478","randomRules":"· {쪽}: 왼쪽 / 오른쪽 중 하나. 병 장면이 나올 때마다 새로 정한다. {반대쪽}은 그 반대다.\n· {N}: 3으로 정한다. 마지막 장면 전까지 열린 병·닫힌 병·금 간 병을 하나씩 지나야 하며, 순서는 매번 섞는다. 화면에는 횟수를 드러내지 않는다.\n· \"열린 병\", \"닫힌 병\", \"금 간 병\" 장면은 각각 정확히 한 번씩 나오며, 직전 장면과 같은 종류는 나오지 않는다. 마지막 통과까지 총 4번의 선택이 필요하므로 체류 상한은 4~6턴 중 정한다.\n· 세 장면은 문장 구조가 같고, 병의 상태를 말하는 문장만 다르게 쓴다.\n(예시) 열린 병의 마개를 닫고, 금 간 병에서 멀어지고, 닫힌 병을 건드리지 않고 지나간다. 세 종류를 모두 넘긴 뒤 마지막 장면이 나온다. 순서는 매 항해 달라진다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"{쪽}에 유리병이 하나 떠 있다. 마개가 열려 있다.","choices":[{"text":"뱃전을 대고 마개를 닫아 준다","result":"→ 병이 닫힌 채 뒤로 흘러간다. 넘긴 장면이 {N}에 못 미치면 다른 병 장면 중 하나로. {N}에 닿으면 \"마지막 유리병이 배 뒤로 사라진다. 수면에 병 그림자가 사라진 자리부터 물빛이 맑아진다.\"로.","pass":false,"death":false,"targets":[3]},{"text":"병을 그대로 두고 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"병을 뱃전으로 끌어당겨 안을 들여다본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"병을 물에 가라앉힌다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"{쪽}에 유리병이 하나 떠 있다. 마개가 닫혀 있다.","choices":[{"text":"건드리지 않고 그대로 젓는다","result":"→ 병이 뱃전 곁을 스쳐 뒤로 흘러간다. 넘긴 장면이 {N}에 못 미치면 다른 병 장면 중 하나로. {N}에 닿으면 \"마지막 유리병이 배 뒤로 사라진다. 수면에 병 그림자가 사라진 자리부터 물빛이 맑아진다.\"로.","pass":false,"death":false,"targets":[3]},{"text":"마개를 한 번 더 눌러 닫는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"마개를 열어 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"병을 흔들어 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"{쪽}에 유리병이 하나 떠 있다. 유리에 금이 가 있다.","choices":[{"text":"{반대쪽}으로 저어 비켜 간다","result":"→ 병이 멀리 뒤로 흘러간다. 넘긴 장면이 {N}에 못 미치면 다른 병 장면 중 하나로. {N}에 닿으면 \"마지막 유리병이 배 뒤로 사라진다. 수면에 병 그림자가 사라진 자리부터 물빛이 맑아진다.\"로.","pass":false,"death":false,"targets":[3]},{"text":"{쪽}으로 저어 병 곁을 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"금 간 곳을 손으로 막는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"젓기를 멈추고 금을 살핀다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"마지막 유리병이 배 뒤로 사라진다. 수면에 병 그림자가 사라진 자리부터 물빛이 맑아진다.","choices":[{"text":"앞쪽으로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"병이 있던 쪽으로 저어 간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃머리를 돌려 흘러간 병을 살핀다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"병 하나를 건져 배에 싣는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":40,"name":"두 배가 떠다니는 호수","description":"평범한 아이보리색 물에 두 배가 떠 있다. 두 배의 양 끝에는 거대한 U자 형태의 굽쇠가 달려 있다. 저곳을 통과하려 하자 점점 두 배가 가까워진다.","law":"두 배는 공명 굽쇠로 주기적으로 부딪히고 떨어진다. 반드시 그 사이를 통과해야 하며, 배의 꼬리 부분이 부서져야만 통과할 수 있다. 배를 돌리면 안 된다.","hints":["두 사람이 만나는 자리는 꼬리를 값으로 받는다네. 등을 돌리면 값이 오른다네."],"rumors":["두 배 사이로 끝까지. 돌리지 않기. 꼬리가 부서져야 나간다."],"hex":"#8cabc1","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"두 배가 점점 가까워진다. 이대로 간다면 두 배 사이에 끼어서 침몰할 것 같다.","choices":[{"text":"그대로 두 배 사이로 젓는다","result":"→ 굽쇠가 낮게 울리기 시작한다. “두 배가 빠른 속도로 가까워진다. 이대로라면 배가 사이에 끼어 부서질 듯하다.”로.","pass":false,"death":false,"targets":[1]},{"text":"배를 돌려 반대 방향으로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 멈추고 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"두 배가 빠른 속도로 가까워진다. 이대로라면 배가 사이에 끼어 부서질 듯하다.","choices":[{"text":"그럼에도 끝까지 나아간다","result":"→ 배 끝부분이 두 배 사이에 끼어 부서진다. “배 꼬리가 부서진 채 두 배 사이를 빠져나왔다. 앞쪽 물이 갈라진다.”로.","pass":false,"death":false,"targets":[2]},{"text":"이제라도 배를 돌린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"귀를 막고 노를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"배 꼬리가 부서진 채 두 배 사이를 빠져나왔다. 앞쪽 물이 갈라진다.","choices":[{"text":"물이 갈리는 곳으로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"부서진 꼬리 조각을 건지러 돌아간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"부서진 자리를 살피느라 노를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":41,"name":"비추는 호수","description":"물이 거울처럼 배와 선원의 얼굴을 비춘다. 끝이 {끝}이고 손잡이에 {천} 천이 감긴 노가 손에서 미끄러진다. 노는 물속으로 사라졌는데, 수면에 비친 손은 여전히 노를 쥐고 있다. 이내 물 밑에서 다른 노들이 밀려 올라온다.","law":"수면에 비친 손이 노를 붙잡고 있으면 노 하나를 건네야 손을 놓는다. 놓기 전에는 빠뜨린 노라도 잡아당기지 않는다. 그물·밧줄·닻을 건네면 다른 노가 돌아오니 건드리지 않는다. 손이 놓아준 뒤에 끝과 천을 살펴 자기 노만 건져 떠난다.","hints":["비추는 물은 쥔 것을 그냥 놓지 않는다네."],"rumors":["비친 손엔 노 하나. 다른 것을 주면 남의 노. 제 노만 건지기."],"hex":"#76b7c4","randomRules":"· {끝}, {다른 끝}, {천}: 21-06과 같은 목록에서 따로 정한다.\n· {다른 물건}: 그물 / 밧줄 / 닻 중 하나. 셋 다 받침 있는 말이라 \"을/이\"로 고정된다.\n· \"노 두 개\" 장면에서 두 노를 말하는 순서는 매번 섞는다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"물 위로 노 두 개가 떠오른다. 하나는 끝이 {끝}이고 다른 하나는 {다른 끝}이다. 손잡이에는 모두 {천} 천이 감겨 있다. 수면에 비친 손이 두 노를 붙잡고 있다.","choices":[{"text":"노 하나를 물에 건넨다","result":"→ 건넨 노가 물속으로 내려간다. “끝이 {끝}인 노가 뱃전에 닿는다. 손잡이에는 {천} 천이 감겨 있다. 물에 비치던 손은 자취를 감췄다.”로.","pass":false,"death":false,"targets":[2]},{"text":"{다른 물건}을 물에 건넨다","result":"→ {다른 물건}이 물속으로 내려간다. “끝이 {다른 끝} 노 하나가 뱃전에 닿았다. 손잡이에는 {천} 천이 감겨 있다. 물이 노를 놓았다.”로.","pass":false,"death":false,"targets":[1]},{"text":"끝이 {끝} 노를 잡아당긴다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"끝이 {다른 끝} 노를 잡아당긴다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"끝이 {다른 끝} 노 하나가 뱃전에 닿았다. 손잡이에는 {천} 천이 감겨 있다. 물이 노를 놓았다.","choices":[{"text":"건드리지 않고 기다린다","result":"→ 다른 노들이 다가온다. “물 위로 노 두 개가 떠오른다. 하나는 끝이 {끝}이고 다른 하나는 {다른 끝}이다. 손잡이에는 모두 {천} 천이 감겨 있다. 수면에 비친 손이 두 노를 붙잡고 있다.”로.","pass":false,"death":false,"targets":[0]},{"text":"노를 건진다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"끝이 {끝}인 노가 뱃전에 닿는다. 손잡이에는 {천} 천이 감겨 있다. 물에 비치던 손은 자취를 감췄다.","choices":[{"text":"노를 건진다","result":"→ 손잡이가 익숙하다. “노가 손에 돌아왔다. 앞쪽 물빛이 갈라진다.”로.","pass":false,"death":false,"targets":[3]},{"text":"다른 물건을 더 던지고 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"건드리지 않고 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"노가 손에 돌아왔다. 앞쪽 물빛이 갈라진다.","choices":[{"text":"젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"가라앉는 노 하나를 마저 건진다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"물에 비친 배를 들여다본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":42,"name":"부표 호수","description":"물이 버찌빛이다. 물 너머로 부표가 줄지어 떠 있다. 부표는 붉은 것도 있고 흰 것도 있다.","law":"붉은 부표는 배의 왼쪽에 두고 지나고, 흰 부표는 배의 오른쪽에 두고 지난다. 부표를 건드리거나 배를 붙이지 않는다.","hints":["더운 낯과 찬 낯은 앉는 자리가 다르다네."],"rumors":["붉은 건 왼쪽, 흰 건 오른쪽. 같은 색 둘은 한쪽에, 다른 색 둘은 사이로."],"hex":"#b45d67","randomRules":"· {색}: 붉은 / 흰 중 하나. 부표 하나 장면과 같은 색 부표 둘 장면이 나올 때마다 새로 정한다.\n· {N}: 3으로 정한다. 부표 하나·같은 색 둘·서로 다른 색 둘의 장면을 하나씩 지난 다음 마지막 장면이 나온다. 순서는 매번 섞는다. 화면에는 횟수를 드러내지 않는다.\n· \"부표 하나\", \"같은 색 부표 둘\", \"붉은 부표와 흰 부표\" 장면은 각각 정확히 한 번씩 나온다. 마지막 통과까지 총 4번의 선택이 필요하므로 체류 상한은 4~6턴 중 정한다.\n· 세 장면은 선택지 문장이 같고, 장면 문장에 나오는 색만 다르다. 장면 문장에서 \"왼쪽에 둔다\", \"오른쪽에 둔다\"는 말은 쓰지 않는다.\n(예시) {N}=3 → \"붉은 부표 하나가 떠 있다\"가 나오면 부표를 왼쪽에 두고 지난다. \"흰 부표 둘이 나란히 떠 있다\"가 나오면 둘을 오른쪽에 두고 지난다. \"왼쪽에 붉은 부표, 오른쪽에 흰 부표\"가 나오면 사이로 지난다. 그러면 마지막 장면이 나온다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"뱃머리 앞에 {색} 부표 하나가 떠 있다.","choices":[{"text":"부표를 {색}에 맞는 쪽에 두고 지나간다","result":"→ ({색}이 붉은 경우: 왼쪽에 두고, 흰 경우: 오른쪽에 두고) 부표가 뱃전 곁을 스쳐 뒤로 흘러간다. 넘긴 장면이 {N}에 못 미치면 다른 부표 장면 중 하나로. {N}에 닿으면 \"마지막 부표들이 양옆으로 멀어진다. 버찌빛 수면이 끝난 곳에 넓은 빈 수로가 나타난다.\"로.","pass":false,"death":false,"targets":[3]},{"text":"부표를 {색}에 맞지 않는 쪽에 두고 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"부표 위를 곧장 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"부표에 배를 붙이고 살핀다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"뱃머리 앞에 {색} 부표 둘이 나란히 떠 있다.","choices":[{"text":"둘을 {색}에 맞는 쪽에 한꺼번에 두고 지나간다","result":"→ 부표 둘이 나란히 뒤로 흘러간다. 넘긴 장면이 {N}에 못 미치면 다른 부표 장면 중 하나로. {N}에 닿으면 \"마지막 부표들이 양옆으로 멀어진다. 버찌빛 수면이 끝난 곳에 넓은 빈 수로가 나타난다.\"로.","pass":false,"death":false,"targets":[3]},{"text":"둘 사이로 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"둘을 {색}에 맞지 않는 쪽에 한꺼번에 두고 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"한 부표만 비켜 가고 다른 부표는 스쳐 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"뱃머리 앞에 부표 둘이 나란히 떠 있다. 왼쪽은 붉은 부표, 오른쪽은 흰 부표다.","choices":[{"text":"둘 사이로 지나간다","result":"→ 부표 둘이 양쪽 뱃전 곁으로 흘러 뒤로 멀어진다. 넘긴 장면이 {N}에 못 미치면 다른 부표 장면 중 하나로. {N}에 닿으면 \"마지막 부표들이 양옆으로 멀어진다. 버찌빛 수면이 끝난 곳에 넓은 빈 수로가 나타난다.\"로.","pass":false,"death":false,"targets":[3]},{"text":"둘을 왼쪽에 한꺼번에 두고 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"둘을 오른쪽에 한꺼번에 두고 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"붉은 부표만 비켜 가고 흰 부표는 스쳐 지나간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"마지막 부표들이 양옆으로 멀어진다. 버찌빛 수면이 끝난 곳에 넓은 빈 수로가 나타난다.","choices":[{"text":"앞쪽으로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"마지막 부표를 건져 배에 싣는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뱃머리를 돌려 지나온 부표를 돌아본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"부표가 있던 쪽으로 배를 붙이고 쉰다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":43,"name":"황갈빛 호수","description":"물이 황갈빛 흙처럼 탁하다. 배에 묶인 밧줄이 물속으로 늘어져 있다. 끝에 무엇이 달려 있는지 아무도 모른다.","law":"물속에서 줄을 당기면 풀어 주고, 느슨해지면 기다리지 않고 거둔다. 줄 끝이 배 안으로 들어오면 매듭을 살피지 않고, 다시 내리지 않고 떠난다.","hints":["끄는 쪽엔 길을, 놓는 쪽엔 품을 내주게."],"rumors":["당기면 풀기, 느슨하면 거두기. 끝이 오면 들여다보지 않고 떠나기."],"hex":"#9a7845","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"밧줄이 팽팽하다. 뱃전이 삐걱인다. 물속에서 누가 당기는 것 같다.","choices":[{"text":"줄을 더 풀어 준다","result":"→ 줄이 한동안 빠져나간다. “밧줄이 느슨해졌다. 떠오른 줄이 배 둘레를 돈다.”로.","pass":false,"death":false,"targets":[2]},{"text":"줄을 거둔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"밧줄을 뱃전에 단단히 묶는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"줄을 쥔 채 버틴다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"밧줄을 붙잡은 손이 끌려간다. 줄이 팽팽하다.","choices":[{"text":"손을 떼고 줄을 풀어 준다","result":"→ 손바닥이 쓰라리다. “밧줄이 느슨해졌다. 떠오른 줄이 배 둘레를 돈다.”로.","pass":false,"death":false,"targets":[2]},{"text":"줄을 당긴다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"줄을 놓지 않은 채 노를 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"밧줄이 느슨해졌다. 떠오른 줄이 배 둘레를 돈다.","choices":[{"text":"줄을 거둔다","result":"→ “줄 끝이 배 안으로 들어왔다. 끝에 매듭이 하나 지어져 있다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[3]},{"text":"줄을 더 풀어 준다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"느슨한 채로 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"줄 끝이 배 안으로 들어왔다. 끝에 매듭이 하나 지어져 있다. 앞쪽 물빛이 다르다.","choices":[{"text":"젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"줄 끝을 다시 물에 내린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"매듭을 풀어 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"물빛이 가까워지기를 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":44,"name":"천둥구름 호수","description":"회색 구름이 회색 물 위에 낮게 깔려 있다. 구름 속 어딘가에서 마른 소리가 난다.","law":"번쩍이면 노를 물에서 떼어 뱃전에 눕히고, 높이 쳐들지 않는다. 번쩍임이 연달아 오면 천둥이 다 지나갈 때까지 눕혀 둔다. 천둥이 다 지나간 뒤에 노를 다시 담그고 젓는다. 구름을 올려다보지 않는다.","hints":["하늘이 눈 뜨거든 쥔 것을 눕히게."],"rumors":["번쩍이면 노 눕히기, 쳐들지 않기. 천둥 다 가면 다시 노."],"hex":"#8798a5","randomRules":"","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"구름 속이 하얗게 번쩍인다. 소리는 아직 없다.","choices":[{"text":"노를 물에서 떼어 뱃전에 눕힌다","result":"→ 구름 속에서 낮은 소리가 난다. “구름 속이 두 번 연달아 번쩍인다. 소리는 아직 없다.”로.","pass":false,"death":false,"targets":[1]},{"text":"노를 높이 쳐든다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"그대로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"구름 속이 두 번 연달아 번쩍인다. 소리는 아직 없다.","choices":[{"text":"노를 물에서 떼어 뱃전에 눕힌다","result":"→ 구름 속에서 낮은 소리가 난다. “천둥이 한 번 지나갔다. 구름 속이 아직 요란하다.”로.","pass":false,"death":false,"targets":[2]},{"text":"노를 높이 쳐든다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"그대로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"천둥이 한 번 지나갔다. 구름 속이 아직 요란하다.","choices":[{"text":"노를 눕힌 채 기다린다","result":"→ 구름 속에서 다시 낮은 소리가 난다. “천둥이 다 지나갔다. 배 밑바닥이 떨린다. 구름이 걷히기 시작한다.”로.","pass":false,"death":false,"targets":[3]},{"text":"노를 물에 담근다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 높이 쳐든다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"노를 배 바닥으로 내려놓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"천둥이 다 지나갔다. 배 밑바닥이 떨린다. 구름이 걷히기 시작한다.","choices":[{"text":"노를 다시 담그고 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"노를 눕힌 채 기다린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"걷히는 구름을 올려다본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":45,"name":"갈매빛 호수","description":"물이 갈매빛이다. 수면이 고요하다. 가끔 무언가 이 물 위를 스치고 지나간다. 지나간 자리는 아무 일도 없었던 듯 도로 고요해진다.","law":"눈부신 빛이 닿으면 귀를 막는다. 울림이 닿으면 코를 막는다. 냄새가 닿으면 눈을 감는다. 닿은 감각을 제 손으로 닫지 않는다. 둘 이상을 닫거나 모두 막지 않는다. 닿는 것이 멎으면 아무것도 막지 않은 채 젓는다.","hints":["손님은 언제나 옆문으로 든다네."],"rumors":["빛엔 귀, 울림엔 코, 냄새엔 눈. 하나만. 멎으면 그대로 노."],"hex":"#849474","randomRules":"· {N}: 3 / 4 중 하나. 마지막 장면 전까지 넘겨야 하는 자극 장면 수다. 입장할 때 정하고 화면에는 드러내지 않는다. 마지막 통과 선택을 포함한 {N}+1턴 이상이 확보되도록 체류 상한을 정한다.\n· {빛 묘사}: “물 위로 흰빛이 번쩍 퍼진다.” / “수면이 한꺼번에 하얗게 달아오른다.” / “먼 물 끝에서 눈부신 빛이 밀려온다.” 중 하나. 빛 장면이 나올 때마다 새로 정한다.\n· {소리 묘사}: “물 어딘가에서 낮은 울림이 올라온다.” / “수면이 길게 웅웅 운다.” / “먼 데서 둥근 소리가 물을 타고 온다.” 중 하나. 소리 장면이 나올 때마다 새로 정한다.\n· {냄새 묘사}: “물에서 비릿한 냄새가 올라온다.” / “달큰한 냄새가 수면 위로 번진다.” / “눅눅한 냄새가 물 위에 낮게 깔린다.” 중 하나. 냄새 장면이 나올 때마다 새로 정한다.\n· 빛·소리·냄새 장면은 한 호수에서 각각 한 번 이상 나온다. {N}이 4이면 한 종류가 한 번 더 나온다. 같은 종류가 연속으로 나오지 않는다.\n· 세 장면은 문장 구조가 같고, 닿는 것만 다르다.\n(예시) {N}=3 → 빛이 오면 귀를 막고, 소리가 오면 코를 막고, 냄새가 오면 눈을 감는다. 그러면 마지막 장면이 나온다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"{빛 묘사} 어디서 켜진 빛인지 알 수 없다.","choices":[{"text":"귀를 막는다","result":"→ 빛이 배 위를 훑고 물러난다. 넘긴 장면이 {N}에 못 미치면 다른 종류의 자극 장면 중 하나로. {N}에 닿으면 “닿는 것이 없다. 물이 조용하다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[3]},{"text":"눈을 감는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"코를 막는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"아무것도 막지 않고 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"{소리 묘사} 누가 낸 소리인지 알 수 없다.","choices":[{"text":"코를 막는다","result":"→ 울림이 배 곁을 지나 멀어진다. 넘긴 장면이 {N}에 못 미치면 다른 종류의 자극 장면 중 하나로. {N}에 닿으면 “닿는 것이 없다. 물이 조용하다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[3]},{"text":"귀를 막는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"눈을 감는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"아무것도 막지 않고 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"{냄새 묘사} 오래 머문 냄새 같다.","choices":[{"text":"눈을 감는다","result":"→ 냄새가 물 위를 가로질러 흩어진다. 넘긴 장면이 {N}에 못 미치면 다른 종류의 자극 장면 중 하나로. {N}에 닿으면 “닿는 것이 없다. 물이 조용하다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[3]},{"text":"코를 막는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"귀를 막는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"눈과 귀와 코를 모두 막는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"닿는 것이 없다. 물이 조용하다. 앞쪽 물빛이 다르다.","choices":[{"text":"아무것도 막지 않고 그대로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"눈과 귀와 코를 모두 막고 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"또 닿는 것이 없는지 둘러본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"지나온 물을 돌아본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":46,"name":"양식하는 호수","description":"흰색과 검은색이 섞인 기묘한 물색 사이로 사각형의 양식장이 보인다. 저 멀리 후드를 눌러쓴 그림자가 무언가를 긷고 있다.","law":"양식장 안에서 고체를 긷는 자에게는 먼저 말을 걸지 않고 기다린다. 그자가 먼저 묻는다. “사러 왔소”에는 대답하지 않고, “무엇을 보러 왔소”에는 “물을”이라고 답한다. 그자가 꿈틀거리는 검은 고체를 건네면 받은 뒤 다른 손으로 덮어 세 번 토닥여 재운다. 흰 액체를 건네면 받자마자 돌려준다. 그자가 다시 일하러 가면 그때서야 젓는다.","hints":["긷는 이 앞에선 입을 아끼게. 건네는 것마다 받는 법이 다르다네."],"rumors":["먼저 말하지 않기. ‘사러’엔 침묵, ‘보러’엔 ‘물을’. 검은 건 받아 세 번 토닥, 흰 건 바로 돌려주기."],"hex":"#abb8b0","randomRules":"· {M}: 2로 정한다. 건넴 장면 전에 두 질문을 각각 한 번씩 받는다. 질문 순서는 입장할 때 무작위로 정하고, 화면에는 횟수를 드러내지 않는다. 마지막 통과까지 검은 고체 분기는 6턴, 흰 액체 분기는 5턴이 필요하므로 체류 상한은 6턴으로 정한다.\n· “사러 왔소” 장면과 “무엇을 보러 왔소” 장면은 각각 정확히 한 번 나온다. 순서는 무작위이며 같은 질문을 되풀이하지 않는다.\n· {건네는 것}: 검은 고체 / 흰 액체 중 하나. 건넴 장면이 나올 때 정한다.\n· 검은 고체를 받은 뒤에는 “다른 손으로 덮어 세 번 토닥인다”를 한 번 선택한다. 세 번 토닥이는 동작은 한 장면 안에서 차례로 이루어지고, 선택을 세 번 반복하지 않는다.\n· 첫 장면은 항상 “양식장 한가운데에서…” 장면이다. 검은 고체를 받거나 흰 액체를 돌려준 뒤 그림자가 다시 일하러 돌아가는 장면으로 이어진다. 별도의 대기 선택은 두지 않는다.\n(예시) {건네는 것}=검은 고체 → 먼저 말을 걸지 않고 기다린다(1턴) → 두 질문에 각각 맞게 답한다(2~3턴) → 검은 것을 두 손으로 받는다(4턴) → 다른 손으로 덮어 세 번 토닥인다(5턴) → 그림자가 다시 일하기 시작하면 젓는다(6턴).\n \n[제작자 체류 판정]\n· 검은 고체 분기는 6회, 흰 액체 분기는 5회가 필요하다. 체류 상한은 6턴으로 고정한다.","sceneHeader":"[장면 순서: 첫 장면 → 순서가 섞인 두 질문 → 건넴 장면 → 검은 고체를 받은 경우 세 번 토닥이는 장면 → 마지막 출항 장면. 선택지 순서는 매번 섞는다]","scenes":[{"text":"양식장 한가운데에서 후드를 눌러쓴 그림자가 무언가를 긷고 있다. 배가 사각 물길 안으로 들어선다.","choices":[{"text":"말을 걸지 않고 기다린다","result":"→ 그림자가 긷던 손을 멈추고 천천히 돌아선다. 질문 장면 중 하나로.","pass":false,"death":false,"targets":[]},{"text":"먼저 말을 건다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"양식장 밖으로 돌아 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"긷는 손 곁으로 다가가 들여다본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"후드 속에서 목소리가 묻는다. ‘사러 왔소.’","choices":[{"text":"대답하지 않고 가만히 있는다","result":"→ 그림자가 한동안 이쪽을 바라본다. 넘긴 질문이 {M}에 못 미치면 다른 질문 장면으로. {M}에 닿으면 건넴 장면({건네는 것}에 따라)으로.","pass":false,"death":false,"targets":[]},{"text":"“물을”이라고 답한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"“아니오”라고 답한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"“그렇소”라고 답한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"후드 속에서 목소리가 묻는다. ‘무엇을 보러 왔소.’","choices":[{"text":"“물을”이라고 답한다","result":"→ 그림자가 고개를 끄덕인다. 넘긴 질문이 {M}에 못 미치면 다른 질문 장면으로. {M}에 닿으면 건넴 장면({건네는 것}에 따라)으로.","pass":false,"death":false,"targets":[]},{"text":"대답하지 않고 가만히 있는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"“양식을”이라고 답한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"“당신을”이라고 답한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"그림자가 긷던 손을 내민다. 손바닥 위에서 검은 것이 꿈틀거린다.","choices":[{"text":"두 손으로 받는다","result":"→ “받은 검은 것이 손 안에서 꿈틀거린다. 그림자가 가만히 지켜본다.”로.","pass":false,"death":false,"targets":[5]},{"text":"받지 않고 그림자의 손을 밀어낸다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"받지 않고 가만히 있는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"받자마자 그림자에게 돌려준다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"그림자가 긷던 손을 내민다. 흰 것이 찰랑이는 그릇이 들려 있다.","choices":[{"text":"받자마자 그림자에게 돌려준다","result":"→ 그림자가 그릇을 거두고 다시 고체를 긷기 시작한다. “그림자가 양식장 한가운데에서 다시 무언가를 긷는다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[6]},{"text":"받아서 그릇을 손으로 덮는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"받아서 마신다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"받지 않고 고개를 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"받은 검은 것이 손 안에서 꿈틀거린다. 그림자가 가만히 지켜본다.","choices":[{"text":"다른 손으로 덮어 세 번 토닥인다","result":"→ 첫 번째에 검은 것이 떨리고, 두 번째에 손가락 사이로 오그라든다. 세 번째에 움직임이 멎는다. 그림자가 고개를 돌려 다시 고체를 긷기 시작한다. “그림자가 양식장 한가운데에서 다시 무언가를 긷는다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[6]},{"text":"토닥이지 않고 그림자를 마주 본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"검은 것을 꽉 쥔다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"검은 것을 그림자에게 돌려준다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"그림자가 양식장 한가운데에서 다시 무언가를 긷는다. 앞쪽 물빛이 다르다.","choices":[{"text":"젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"긷는 그림자에게 인사한다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"양식장을 돌아본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"건네받았던 것이 남았는지 손을 살핀다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":47,"name":"어둠 호수","description":"물이 어둠으로 뒤덮여 있다. 물 위에 등불이 점점이 떠 있다. 배가 일정한 빠르기로 나아가자 불빛이 하나씩 꺼지고 있다.","law":"뒤에서 불빛이 꺼지며 어둠이 다가와도, 가깝든 멀든 처음 젓던 빠르기 그대로 젓는다. 어둠이 우리 등불에 닿아도 등불을 끄거나 가리거나 들지 않고 그대로 둔다. 불빛이 모두 꺼지고 어둠이 멎은 뒤에도 빠르기를 바꾸지 않는다.","hints":["뒤를 지우며 오는 것 앞에선 걸음을 바꾸지 말게."],"rumors":["처음 빠르기 그대로. 등불엔 손대지 않기."],"hex":"#222a3b","randomRules":"· {N}: 2 / 3 중 하나. 마지막 장면 전까지 넘겨야 하는 어둠 장면 수다. 입장할 때 정하고 화면에는 드러내지 않는다.\n· {어둠 묘사}: “뒤쪽에서 불빛이 하나씩 꺼지며 어둠이 다가온다. 꺼지는 자리가 바짝 붙었다.” / “뒤쪽 불빛이 꺼지는 것이 뜸해진다. 어둠이 멀어진 듯하다.” / “뒤쪽에서 불빛이 한꺼번에 꺼진다. 어둠이 성큼 다가선다.” 중 하나. 간격 장면이 나올 때마다 새로 정한다.\n· “간격 장면”과 “등불 장면”은 한 호수에서 각각 한 번 이상 나온다. 같은 종류가 연속으로 나오지 않는다.\n· 장면 문장에서 “빠르기”, “서두르다”, “늦추다”라는 말은 쓰지 않는다.\n(예시) {N}=2 → “어둠이 바짝 붙었다”가 나오면 처음 빠르기 그대로 젓는다. “어둠이 우리 등불에 닿는다”가 나오면 등불을 그대로 둔다. 그러면 마지막 장면이 나온다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다. 겹침 장면은 겹치게 해야 하는 경우가 아닌 이상 연속으로 나오지 않는다]","scenes":[{"text":"{어둠 묘사}","choices":[{"text":"처음과 같은 빠르기로 젓는다","result":"→ 어둠이 같은 거리를 두고 뒤따른다. 넘긴 장면이 {N}에 못 미치면 다른 종류의 장면으로. {N}에 닿으면 “뒤쪽 불빛이 모두 꺼졌다. 어둠이 멎었다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[2]},{"text":"서둘러 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"늦춰 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"젓기를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"꺼지는 어둠이 우리 등불에 닿는다. 불꽃이 가늘게 떨린다.","choices":[{"text":"등불을 그대로 둔다","result":"→ 불꽃이 가늘게 떨리다 도로 선다. 넘긴 장면이 {N}에 못 미치면 다른 종류의 장면으로. {N}에 닿으면 “뒤쪽 불빛이 모두 꺼졌다. 어둠이 멎었다. 앞쪽 물빛이 다르다.”로.","pass":false,"death":false,"targets":[2]},{"text":"등불을 끈다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"손으로 불꽃을 가린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"등불을 높이 들어 어둠을 비춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"뒤쪽 불빛이 모두 꺼졌다. 어둠이 멎었다. 앞쪽 물빛이 다르다.","choices":[{"text":"처음과 같은 빠르기로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"이제 늦춰 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"젓기를 멈추고 숨을 돌린다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"뒤를 돌아본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":48,"name":"무지개빛 호수","description":"물이 무지개빛으로 반짝인다. 수면이 흐트러짐 없이 고르다. 앞쪽에서 물길이 갈라지고 있다.","law":"물길이 갈라지면 직전에 간 쪽의 반대 갈래로 저어 간다. 처음 갈림에서는 어느 쪽이든 상관없다. 같은 쪽을 연달아 가지 않고, 갈래 사이 가운데로 가지 않는다. 곧은 물길을 지나도 직전에 간 쪽은 그대로 이어진다. 갈림이 더는 없으면 곧게 젓는다.","hints":["한쪽 발로만 걷는 이는 제자리를 돈다네."],"rumors":["갈림마다 지난번의 반대. 곧은 길은 셈 밖. 갈림이 끝나면 곧게."],"hex":"#b8a7cb","randomRules":"· {N}: 3 / 4 중 하나. 넘겨야 하는 갈림 장면 수다. 입장할 때 정하고 화면에는 드러내지 않는다. 사이에 한 번 나오는 곧은 물길과 마지막 통과 선택을 포함해 {N}+2턴이 필요하다. 따라서 체류 상한은 {N}=3이면 5~6턴, {N}=4이면 6턴으로 정한다.\n· {갈림 묘사}: “앞쪽 물길이 둘로 갈라진다. 두 갈래 모두 고요하다.” / “물이 가운데에서 나뉜다. {넓은 쪽} 갈래가 조금 더 넓다.” / “앞에서 길이 나뉜다. 두 갈래의 물빛이 같다.” 중 하나. 갈림 장면이 나올 때마다 새로 정한다.\n· {넓은 쪽}: 왼쪽 / 오른쪽 중 하나. 갈림 장면이 나올 때마다 새로 정한다. (판단과는 무관한 값이다.)\n· {직전 쪽}: 기록해 두는 값이다. 갈림에서 갈래를 고를 때마다 그 쪽으로 바뀌고, 처음에는 비어 있다. 곧은 물길 장면에서는 바뀌지 않는다.\n· 곧은 물길 장면은 한 호수에서 정확히 한 번 나오고 {N}에 세지 않는다. 첫 장면과 마지막 장면 직전에는 나오지 않고, 갈림과 갈림 사이에서만 나온다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다.]","scenes":[{"text":"{갈림 묘사}","choices":[{"text":"왼쪽 갈래로 저어 간다","result":"→ {직전 쪽}이 왼쪽이면 즉사. 아니면 {직전 쪽}을 왼쪽으로 기록하고 “갈래가 등 뒤로 닫힌다.” 넘긴 갈림 수가 {N}에 못 미치면 다음 장면으로(갈림 또는 곧은 물길). {N}에 닿으면 마지막 장면으로.","pass":false,"death":false,"targets":[]},{"text":"오른쪽 갈래로 저어 간다","result":"→ {직전 쪽}이 오른쪽이면 즉사. 아니면 {직전 쪽}을 오른쪽으로 기록하고 “갈래가 등 뒤로 닫힌다.” 넘긴 갈림 수가 {N}에 못 미치면 다음 장면으로(갈림 또는 곧은 물길). {N}에 닿으면 마지막 장면으로.","pass":false,"death":false,"targets":[]},{"text":"두 갈래 사이 가운데로 저어 간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"왔던 쪽으로 되돌아 저어 간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"물길이 곧게 뻗어 있다. 갈림이 없다. 무지개빛이 고르다.","choices":[{"text":"곧게 저어 간다","result":"→ “물이 말없이 이어진다.” {직전 쪽}은 그대로 두고 다음 갈림 장면으로.","pass":false,"death":false,"targets":[]},{"text":"왼쪽으로 꺾는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"오른쪽으로 꺾는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"젓기를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"갈림이 더는 없다. 앞쪽 물빛이 다르다.","choices":[{"text":"곧게 저어 간다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"직전에 간 쪽의 반대로 꺾는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"직전에 간 쪽으로 꺾는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"젓기를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":49,"name":"종이배 호수","description":"물이 청회빛이다. 우리 배 곁에 종이배 셋이 나란히 떠 있다. {아는 모양 셋} 종이배다. 누가 띄웠는지는 보이지 않는다.","law":"처음 우리 곁에 떠 있던 종이배 셋의 모양을 기억해 둔다. 그중 하나와 같은 모양의 종이배가 오면 곁에서 나란히 저어 간다. 처음 보는 모양의 종이배가 오면 젓기를 멈추고 지나가게 둔다.","hints":["처음 곁에 있던 얼굴은 눈에 새겨 두게."],"rumors":["처음 셋을 기억. 아는 모양엔 나란히, 모르는 모양엔 멈춤."],"hex":"#93a6b6","randomRules":"· {모양 후보}: 돛이 접힌 / 납작한 / 양끝이 뾰족한 / 뒤집힌 / 끝이 말려 올라간, 다섯 가지다.\n· {아는 모양}: 후보 중 서로 다른 셋. 입장할 때 정하고 호수를 나갈 때까지 바꾸지 않는다. 진입 묘사에서 셋을 말하는 순서는 매번 섞는다.\n· {모르는 모양}: 후보 중 {아는 모양}이 아닌 둘.\n· {현재}: 후보 다섯 중 하나. 종이배 장면이 나올 때마다 정한다. 바로 앞 장면과 같은 모양은 나오지 않는다.\n· 이미 나왔던 모양이 두 번째로 나온 장면을 넘기면 마지막 장면으로 간다.\n· 종이배 장면은 최대 다섯 번이다. 네 번째 장면까지 두 번째로 나온 모양이 없었다면, 다섯 번째 장면은 반드시 이미 나온 모양 중 바로 앞 장면과 다른 것으로 정한다. 마지막 장면까지 합쳐 6턴을 넘기지 않는다. (가장 짧으면 종이배 3장면 + 마지막 = 4턴, 가장 길면 종이배 5장면 + 마지막 = 6턴이다.)\n· 마지막 장면 전까지 {아는 모양}과 {모르는 모양}이 각각 한 번 이상 나와야 한다. 그렇지 않게 되면 {현재}를 다시 정한다.\n· {묘사}: “{현재} 종이배 하나가 다가온다.” / “{현재} 종이배 하나가 떠 온다.” / “{현재} 종이배 하나가 배 곁으로 흘러온다.” 중 하나. 장면이 나올 때마다 새로 정한다.\n(예시) {아는 모양}=돛이 접힌, 납작한, 뒤집힌 → 납작한 종이배(나란히) → 끝이 말려 올라간 종이배(멈춘다) → 납작한 종이배(두 번째, 나란히) → 마지막 장면. 가장 긴 경우는 서로 다른 모양 네 개가 나온 뒤 다섯 번째에 그중 하나가 다시 나온다.","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다.]","scenes":[{"text":"{묘사}","choices":[{"text":"곁에서 나란히 저어 간다","result":"→ {현재}가 {아는 모양}이면 정답: “같은 모양의 종이배가 곁에 붙어 함께 떠 간다.” 아니면 즉사.","pass":false,"death":false,"targets":[]},{"text":"젓기를 멈추고 지나가게 둔다","result":"→ {현재}가 {모르는 모양}이면 정답: “낯선 종이배가 소리 없이 지나간다.” 아니면 즉사.","pass":false,"death":false,"targets":[]},{"text":"종이배를 앞질러 간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"종이배 뒤를 따라 저어 간다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"종이배가 더는 오지 않는다. 곁에 있던 종이배 셋도 보이지 않는다. 앞쪽 물빛이 다르다.","choices":[{"text":"그대로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"곁에 있던 종이배를 찾아본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"젓기를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"지나온 물을 돌아본다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]},{"id":50,"name":"숨 쉬는 호수","description":"물이 짙은 군청빛이다. 아주 큰 것이 숨 쉬는 소리가 난다. 물이 그 박자에 맞춰 부풀었다 가라앉는다.","law":"아주 큰 것이 숨을 들이쉬는 소리가 나면 젓기를 멈춘다. 숨을 내쉬는 소리가 나면 늦춰 젓는다. 숨소리가 멎으면 멎기 직전에 하던 대로 한다. 숨소리가 완전히 사라지면 처음 빠르기로 젓는다.","hints":["큰 것의 숨에 맞춰 걸음을 접고 펴게. 숨이 떠나거든 처음으로 돌아가게."],"rumors":["들이쉬면 멈춤, 내쉬면 천천히. 멎으면 하던 대로. 사라지면 처음 빠르기."],"hex":"#29374f","randomRules":"· {N}: 4 / 5 중 하나. 마지막 장면 전까지 넘겨야 하는 숨 장면 수다. 입장할 때 정하고 화면에는 드러내지 않는다. 마지막 장면까지 합쳐 5턴 또는 6턴이다.\n· 숨 장면은 “들이쉼”, “내쉼”, “멎음” 세 가지다. 첫 장면은 항상 들이쉼이다. 이후는 들이쉼 → (멎음) → 내쉼 → (멎음) → 들이쉼 순으로 이어지고, 멎음은 있을 수도 없을 수도 있다. 한 호수에서 “들이쉼 뒤의 멎음”과 “내쉼 뒤의 멎음”이 각각 한 번 이상 나오게 정한다.\n· {직전 숨}: 기록해 두는 값이다. 처음에는 비어 있고, 들이쉼 장면을 넘기면 “들이쉼”으로, 내쉼 장면을 넘기면 “내쉼”으로 바뀐다. 멎음 장면에서는 바뀌지 않는다.\n· {들이쉼 묘사}: “숨을 들이쉬는 소리. 물이 부풀어 오른다.” / “낮고 긴 숨이 들어온다. 수면이 위로 불룩해진다.” / “무언가 숨을 크게 들이쉰다. 물이 부푼다.” 중 하나.\n· {내쉼 묘사}: “숨을 내쉬는 소리. 물이 가라앉는다.” / “긴 숨이 빠져나간다. 수면이 내려앉는다.” / “무언가 숨을 길게 내쉰다. 물이 꺼진다.” 중 하나.\n· {멎음 묘사}: “숨소리가 멎었다. 물이 움직이지 않는다.” / “숨이 끊긴 듯 고요하다. 수면이 그대로다.” / “숨소리가 뚝 그쳤다. 물이 제자리에 있다.” 중 하나.\n· 정답 응답: 들이쉼이면 “젓기를 멈춘다”, 내쉼이면 “늦춰 젓는다”. 멎음이면 {직전 숨}이 들이쉼일 때 “젓기를 멈춘다”, 내쉼일 때 “늦춰 젓는다”.\n(예시) {N}=4 → 들이쉼(멈춘다) → 멎음(들이쉼 뒤라 멈춘다) → 내쉼(늦춰 젓는다) → 멎음(내쉼 뒤라 늦춰 젓는다) → 마지막 장면(처음 빠르기).","sceneHeader":"[장면 중 하나가 랜덤으로 출현. 선택지 순서는 매번 섞는다.]","scenes":[{"text":"{현재 장면의 묘사}","choices":[{"text":"젓기를 멈춘다","result":"→ 정답 응답이 “젓기를 멈춘다”이면 정답. 아니면 즉사.","pass":false,"death":false,"targets":[]},{"text":"늦춰 젓는다","result":"→ 정답 응답이 “늦춰 젓는다”이면 정답. 아니면 즉사.","pass":false,"death":false,"targets":[]},{"text":"처음 빠르기로 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"서둘러 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]},{"text":"숨소리가 완전히 사라졌다. 앞쪽 물빛이 다르다.","choices":[{"text":"처음 빠르기로 젓는다","result":"→ 통과.","pass":true,"death":false,"targets":[]},{"text":"젓기를 멈춘다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"늦춰 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]},{"text":"서둘러 젓는다","result":"→ 즉사.","pass":false,"death":true,"targets":[]}]}]}];
 const byId = new Map(lakes.map(lake=>[lake.id,lake]));
 const rng = n => Math.floor(Math.random()*n);
 function shuffle(items){
   const result = items.slice();
   for(let i=result.length-1;i>0;i--){
     const j=rng(i+1);
     [result[i],result[j]]=[result[j],result[i]];
   }
   return result;
 }
 const format = (text, vars) => text.replace(/\{([^{}]+)\}/g, (match, key)=>vars[key]??match);
 const escapeText = text => String(text).replace(/[&<>"']/g, ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 let state = null, makeStory014, storyChoice014;
 const mermaidDeath015 = () => { state.result = "failed"; };
 const completeLake = () => { state.result = "passed"; };
// 대호수 시뮬레이터의 항해 규칙 v022
(function(){
 const defs=new Map(lakes.map(d=>[d.id,d])), pick=a=>a[rng(a.length)], side=()=>pick(['왼쪽','오른쪽']);
 const opposite=x=>x==='왼쪽'?'오른쪽':x==='오른쪽'?'왼쪽':'앞쪽';
 const limits={7:4,11:4,12:4,13:4,16:4,19:4,23:4,30:4,38:4,39:4,42:4,44:4};
 function seed(st){
  const id=st.id,v=st.vars,dirs=['왼쪽','오른쪽'],full=['왼쪽','앞쪽','오른쪽'];
  if([9,14,17,19,31,32,33,34,35,36,37,45,47,48].includes(id))v.N=([35,45,48].includes(id)?pick([3,4]):id===19?3:pick([2,3]));
  if(id===39||id===42)v.N=3;
  if(id===36)v.N=pick([2,3]);
  if(id===46){v.M=2;v['건네는 것']=pick(['검은 고체','흰 액체']);}
  if(id===25||id===29)v.N=id===25?pick([2,3,4]):pick([2,3]);
  if(id===25){
   const count=v.N,words=['','한','두','세','네','다섯'];
   v['N-1']=words[count-1];v['N+1']=words[count+1];
   v['똑 × N']=Array(count).fill('똑').join(', ')+'.';
   v.N=words[count];
  }
  if(id===30){
   v.N=pick([3,4]);
   const shoePlan=shuffle(['왼쪽','오른쪽','우리 배']);
   if(v.N===4){
    const extra=pick(['왼쪽','오른쪽','우리 배']);
    const slots=[0,1,2,3].filter(i=>(i===0||shoePlan[i-1]!==extra)&&(i===3||shoePlan[i]!==extra));
    shoePlan.splice(pick(slots),0,extra);
   }
   st.shoePlan=shoePlan;st.shoeMatchDone=false;
  }
  if(id===35){
   st.moonPlan=shuffle([0,1,2]);
   if(v.N===4)st.moonPlan.push(pick(st.moonPlan.slice(0,2)));
   st.lastMovingMoon=null;
  }
  if(id===6||id===41){
   const ends=['갈라진','깨진','둥글게 닳은','멀쩡한'];
   v['끝']=pick(ends);v['다른 끝']=pick(ends.filter(x=>x!==v['끝']));
   v['천']=pick(['검은','붉은','흰','푸른']);v['다른 물건']=pick(['그물','밧줄','닻']);
  }
  if(id===14)v['우리 색']=pick(['붉은','푸른','노란']);
  if(id===23)bellOrder(st);
  if(id===26)v['내 자리']=pick(['뱃머리','가운데','고물']);
  if(id===27){v['도는 쪽']=side();v['반대쪽']=opposite(v['도는 쪽']);}
  if(id===30){v['틈 쪽']=side();v['반대쪽']=opposite(v['틈 쪽']);}
  if(id===31)v['궤짝 쪽']='가운데';
  if(id===46)st.plan=shuffle([1,2]);
  if([34,39,42].includes(id))st.plan=shuffle(id===34?[0,1]:[0,1,2]);
  if(id===37||id===47)st.plan=shuffle([0,1]);
  if(id===45){
   const order=shuffle([0,1,2]);if(v.N===4)order.splice(2,0,order[0]);st.plan=order;
  }
  if(id===48){st.straightAfter=1+rng(v.N-1);st.lastResult48='';}
 }
 function bellOrder(st){
  const q=shuffle(['큰','가운데','작은']);['첫째','둘째','셋째'].forEach((k,i)=>st.vars[k]=q[i]);
 }
 function enter(st,index){
  const v=st.vars,id=st.id;
  if([9,14,17,35,39].includes(id)){v['쪽']=side();v['반대쪽']=opposite(v['쪽']);}
  if(id===6)v['손잡이 천']=Math.random()<.5?v['천']:pick(['검은','붉은','흰','푸른'].filter(x=>x!==v['천']));
  if(id===14){
   const same=st.count===0?Math.random()<.5:!st.seen.same?true:!st.seen.diff?false:Math.random()<.5;
   v['색']=same?v['우리 색']:pick(['붉은','푸른','노란'].filter(x=>x!==v['우리 색']));
  }
  if(id===22){
   const colors=shuffle(['붉은','푸른','노란']);v['빛1']=colors[0];v['빛2']=colors[1];
   const names={'붉은,푸른':'보랏빛','노란,붉은':'주황빛','노란,푸른':'초록빛'};
   v['섞인 빛']=names[[v['빛1'],v['빛2']].sort().join(',')]||'보랏빛';
  }
  if(id===26){
   v['선원 자리']=pick(['뱃머리','가운데','고물'].filter(x=>x!==v['내 자리']));
   v['없는 자리']=pick(['돛대 꼭대기','뱃전 바깥','배 밑']);
  }
  if(id===28){
   v['참 쪽']=pick(['왼쪽','앞쪽','오른쪽']);v['거짓 쪽']=pick(['왼쪽','앞쪽','오른쪽']);
   const rest=['왼쪽','앞쪽','오른쪽'].filter(x=>x!==v['참 쪽']);
   v['다른 쪽1']=rest[0];v['다른 쪽2']=rest[1];
  }
  if(id===30&&index===0){
   v['앞코']=st.shoePlan[st.count];
   v['신발']=pick(['끈이 풀린','굽이 닳은','아주 작은','진흙이 말라붙은','앞코가 해진']);
   const safe=v['앞코']==='왼쪽'?'오른쪽':v['앞코']==='오른쪽'?'왼쪽':null;
   v['자리']=safe&&!st.shoeMatchDone?safe:pick(['왼쪽','뱃머리 앞','오른쪽']);
   if(safe&&v['자리']===safe)st.shoeMatchDone=true;
  }
  if(id===35){
   if(index===0||index===1){
    const places=shuffle(['왼쪽','앞쪽','오른쪽']);
    v['하늘 쪽']=places[0];v['물 쪽']=places[1];
    v['하늘 움직임']=pick(['하늘의 달이 조금 낮아진다.','하늘의 달이 물 끝 쪽으로 기운다.']);
    v['물 움직임']=pick(['물의 달이 배 쪽으로 미끄러져 온다.','물의 달이 물 위에서 자리를 옮긴다.']);
    st.lastMovingMoon=index===0?'하늘의 달':'물의 달';
   }
   if(index===3)v['사라진 달']=st.lastMovingMoon;
  }
  if(id===31){if(!v['낮은 쪽']){v['낮은 쪽']=side();v['높은 쪽']=opposite(v['낮은 쪽']);}v['반대쪽']=opposite(v['궤짝 쪽']);}
  if(id===32)v['말']=pick(['다 왔다.','앞을 봐.','조금만 더 왼쪽.']);
  if(id===33)v['쪽']=pick(['왼쪽','오른쪽','뒤쪽']);
  if(id===34){
   v['길잡이 모습']=pick(['물결에 흔들리며 종이 운다','멎은 채 종도 조용하다']);
   v['아닌 모습']=pick(['흔들리지 않는데 종이 운다','물결에 흔들리는데 종이 울지 않는다']);
  }
  if(id===36){
   v['물 끝 쪽']=pick(['왼쪽','앞쪽','오른쪽']);
   v['다른 쪽']=pick(['왼쪽','앞쪽','오른쪽'].filter(x=>x!==v['물 끝 쪽']));
   v['가까운 쪽']=pick(['왼쪽','앞쪽','오른쪽'].filter(x=>x!==v['물 끝 쪽']));
   v['지연']=['한참 뒤에','조금 뒤에','금방'][Math.min(st.count,2)];
  }
  if(id===37){
   const dirs=shuffle(['왼쪽','가운데','오른쪽']);
   v['빠른 쪽']=dirs[0];v['느린 쪽']=dirs[1];v['중간 쪽']=dirs[2];
  }
  if(id===42)v['색']=pick(['붉은','흰']);
  if(id===45){
   v['빛 묘사']=pick(['물 위로 흰빛이 번쩍 퍼진다.','수면이 한꺼번에 하얗게 달아오른다.','먼 물 끝에서 눈부신 빛이 밀려온다.']);
   v['소리 묘사']=pick(['물 어딘가에서 낮은 울림이 올라온다.','수면이 길게 웅웅 운다.','먼 데서 둥근 소리가 물을 타고 온다.']);
   v['냄새 묘사']=pick(['물에서 비릿한 냄새가 올라온다.','달큰한 냄새가 수면 위로 번진다.','눅눅한 냄새가 물 위에 낮게 깔린다.']);
  }
  if(id===47)v['어둠 묘사']=pick(['뒤쪽에서 불빛이 하나씩 꺼지며 어둠이 다가온다. 꺼지는 자리가 바짝 붙었다.','뒤쪽 불빛이 꺼지는 것이 뜸해진다. 어둠이 멀어진 듯하다.','뒤쪽에서 불빛이 한꺼번에 꺼진다. 어둠이 성큼 다가선다.']);
  if(id===48){
   v['넓은 쪽']=side();
   v['갈림 묘사']=format(pick(['앞쪽 물길이 둘로 갈라진다. 두 갈래 모두 고요하다.','물이 가운데에서 나뉜다. {넓은 쪽} 갈래가 조금 더 넓다.','앞에서 길이 나뉜다. 두 갈래의 물빛이 같다.']),v);
  }
  const scene=defs.get(id).scenes[index];
  if(!scene)throw Error('호수 장면 없음: '+id+'-'+index);
  st.step=index;st.order=shuffle(scene.choices.map((_,i)=>i));st.sceneText=format(scene.text,v);
 }
 makeStory014=function(lake){
  const id=lake.id,st={id,scripted:true,scriptVersion022:true,step:0,turns:0,turnLimit:6,vars:{},order:[],count:0,seen:{},done38:0,plan:[],lastSide:null,straightUsed:false};
  seed(st);
  const v=st.vars,N=v.N;
  let min=limits[id]||3;
  if([9,14,17,30,33,34,35,37,39,42,47].includes(id))min=Math.max(min,(N||2)+1);
  if(id===25)min=Math.max(min,4);
  if([29,31,32,36,48].includes(id))min=N+2;
  if(id===45)min=N+1;
  if(id===46)min=6;
  if(id===5)min=3;
  if(id===41)min=4;
  st.turnLimit=min+rng(Math.max(1,7-min));
  let first=0;
  if(id===5||id===20)first=rng(defs.get(id).scenes.length);
  else if([1,2,3,4,6,7,8,10,18,21,22,24,26,27,28,33,40,41,43].includes(id))first=pick([0,0,1].filter(x=>x<defs.get(id).scenes.length));
  else if(id===14)first=0;
  else if([17,34,37,39,42,45,47].includes(id))first=st.plan[0]??0;
  else if(id===35)first=st.moonPlan[0];
  enter(st,first);
  return st;
 };
 storyChoice014=function(i){
  const id=state.current,st=state.lakeStory;
  const scene=defs.get(id).scenes[st.step],actual=st.order[i],op=scene?.choices[actual];
  if(!op)return;
  let valid=!op.death, next=op.targets.find(x=>x!==st.step)??op.targets[0];
  const prior=st.step,v=st.vars,N=v.N||2;
  if(id===30&&prior===0)valid=actual===({'왼쪽':1,'오른쪽':0,'우리 배':2}[v['앞코']]);
  if(id===14&&prior===0){valid=(actual===(v['색']===v['우리 색']?0:1));}
  if(id===48&&prior===0){
   valid=actual<2&&(st.lastSide===null||(actual===0?'왼쪽':'오른쪽')!==st.lastSide);
  }
  if(!valid)return mermaidDeath015(id);
  st.turns++;
  if(st.turns>st.turnLimit)return mermaidDeath015(id);
  if(op.pass){
   
   completeLake(true,'호수의 경계를 건넜습니다.');return;
  }
  if(id===5&&prior<3){
   st.count++;const remain=st.turnLimit-st.turns,chance=Math.min(.9,.22+.19*st.count);
   next=remain<=1||Math.random()<chance?3:pick([0,1,2].filter(x=>x!==prior));
  }else if(id===9){st.count++;next=st.count>=N?1:0;}
  else if(id===12&&prior===0){st.count++;next=st.count>=2?4:0;}
  else if(id===13&&(prior===0||prior===1)){
   st.count++;next=st.count>=2?2:pick([0,1]);
  }else if(id===14&&prior===0){
   st.seen[v['색']===v['우리 색']?'same':'diff']=true;st.count++;
   next=st.count>=N?1:0;
  }else if(id===17&&prior<2){
   st.count++;next=st.count>=N?2:1-prior;
  }else if(id===19&&prior<3){
   st.count++;next=st.count>=3?3:pick([0,1,2].filter(x=>x!==prior));
  }else if(id===23){
   if(op.result.includes('순서를 새로 정한다')){bellOrder(st);next=0;}
  }else if(id===27&&prior===1&&actual===1){
   v['도는 쪽']=opposite(v['도는 쪽']);v['반대쪽']=opposite(v['도는 쪽']);next=2;
  }else if(id===29){
   if(prior===0||prior===1){
    st.count++;
    next=st.count>=N?3:st.count===1&&N===2&&Math.random()<.5?2:1;
   }
  }else if(id===30&&prior===0){
   st.count++;next=st.count>=N?1:0;
  }else if(id===31&&prior<2){
   if(prior===0)v['궤짝 쪽']=v['높은 쪽'];
   st.count++;
   if(st.count>=N)next=2;
   else{
    const nextLow=side(),nextHigh=opposite(nextLow);
    next=v['궤짝 쪽']===nextHigh?1:0;
    v['낮은 쪽']=nextLow;v['높은 쪽']=nextHigh;
   }
  }else if(id===32){
   if(prior===0){next=pick([1,2,3]);}
   else if(prior<4){st.count++;next=st.count>=N?4:pick([1,2,3].filter(x=>x!==prior));}
  }else if(id===33&&prior<2){
   st.count++;next=st.count>=N?2:1-prior;
  }else if(id===34&&prior<2){
   st.count++;next=st.count>=N?2:1-prior;
  }else if(id===35&&prior<3){
   st.count++;next=st.count>=N?3:st.moonPlan[st.count];
  }else if(id===36){
   if(prior===0)next=pick([1,2]);
   else if(prior===1||prior===2){
    st.seen[prior]=true;st.count++;
    next=st.count>=N?3:!st.seen[2]?2:1;
   }
  }else if(id===37&&prior<2){
   st.count++;next=st.count>=N?2:1-prior;
  }else if(id===38){
   if(prior===0){
    st.done38++;next=st.done38>=2?2:(!st.seen.fake38&&st.turnLimit-st.turns>=3&&Math.random()<.5?1:0);
    if(next===1)st.seen.fake38=true;
   }else if(prior===1)next=0;
  }else if([39,42].includes(id)&&prior<3){
   st.count++;next=st.count>=3?3:st.plan[st.count];
  }else if(id===45&&prior<3){
   st.count++;next=st.count>=N?3:st.plan[st.count];
  }else if(id===46){
   if(prior===0)next=st.plan[0];
   else if(prior===1||prior===2){
    st.count++;next=st.count===1?st.plan[1]:(v['건네는 것']==='검은 고체'?3:4);
   }else if(prior===3)next=5;
   else if(prior===4||prior===5)next=6;
  }else if(id===47&&prior<2){
   st.count++;next=st.count>=N?2:1-prior;
  }else if(id===48){
   if(prior===0){
    st.lastSide=actual===0?'왼쪽':'오른쪽';st.count++;
    st.lastResult48='갈래가 등 뒤로 닫힌다.';
    next=st.count>=N?2:!st.straightUsed&&st.count===st.straightAfter?1:0;
   }else if(prior===1){st.straightUsed=true;st.lastResult48='물이 말없이 이어진다.';next=0;}
  }
  if(next===undefined||!defs.get(id).scenes[next])return mermaidDeath015(id);
  enter(st,next);
 };
})();

// 대호수 시뮬레이터의 항해 규칙 v023
(function(){
 const source=new Map(lakes.map(d=>[d.id,d])), ids=new Set([9,14,49,50]), random=a=>a[rng(a.length)];
 const correct=text=>({text,result:'→ 정답.',death:false,pass:false,targets:[]});
 const wrong=text=>({text,result:'→ 즉사.',death:true,pass:false,targets:[]});
 function createFlags(st){
  const v=st.vars;v.N=random([3,4]);v['청']='올림';v['백']='올림';
  const possibles=(f,final)=>{
   const found=[];
   const add=(kind,target,other,after,says)=>{
    const both=after.청==='내림'&&after.백==='내림';
    if(both!==final)return;
    let right,bad;
    if(kind==='both'){right='청기와 백기를 모두 내린다';bad=['청기만 내린다','백기만 내린다','아무것도 하지 않는다'];}
    else if(kind==='down'){right=target+'기만 내린다';bad=['청기와 백기를 모두 내린다','다른 깃발만 내린다','아무것도 하지 않는다'];}
    else if(kind==='up'){right=target+'기만 올린다';bad=['청기와 백기를 모두 올린다','다른 깃발만 올린다','아무것도 하지 않는다'];}
    else if(kind==='negdown'){right=target+'기만 내린다';bad=['청기와 백기를 모두 내린다',other+'기만 내린다','아무것도 하지 않는다'];}
    else{right=target+'기만 올린다';bad=['청기와 백기를 모두 올린다',other+'기만 올린다','아무것도 하지 않는다'];}
    found.push({says,kind,after,prohibition:kind.startsWith('neg'),
       options:[correct(right),...bad.map(wrong)]});
   };
   for(const target of ['청','백']){
    const other=target==='청'?'백':'청';
    if(f[target]==='올림'){
     const to={...f,[target]:'내림'};
     add('down',target,other,to,target+'기 내려.');
     add('negdown',target,other,to,other+'기 내리지 말고 '+target+'기 내려.');
    }else{
     const to={...f,[target]:'올림'};
     add('up',target,other,to,target+'기 올려.');
     add('negup',target,other,to,other+'기 올리지 말고 '+target+'기 올려.');
    }
   }
   if(f.청==='올림'&&f.백==='올림')add('both',null,null,{청:'내림',백:'내림'},'청기 백기 모두 내려.');
   return found;
  };
  for(let attempt=0;attempt<500;attempt++){
   let f={청:'올림',백:'올림'},plan=[];
   for(let i=0;i<v.N;i++){
    const candidates=possibles(f,i===v.N-1);if(!candidates.length)break;
    const weighted=candidates.flatMap(x=>x.prohibition?[x,x,x]:[x]);
    const c=random(weighted);plan.push(c);f=c.after;
   }
   if(plan.length===v.N&&plan.some(x=>x.prohibition)){st.flagsPlan=plan;return;}
  }
  throw Error('청백기 명령 구성이 불가능합니다.');
 }
 function createDoor(st){
  const v=st.vars;v.M=random([1,2]);v['두드림']=0;st.lastOther=null;
  const base=['wave','handle',...Array(v.M).fill('other')];let a;
  do{a=shuffle(base)}while(a[a.length-1]==='wave');
  st.doorPlan=[...a,'wave','exit'];
 }
 function createPaper(st){
  const forms=shuffle(['돛이 접힌','납작한','양끝이 뾰족한','뒤집힌','끝이 말려 올라간']);
  st.known=forms.slice(0,3);st.unknown=forms.slice(3);
  st.seenForms=[];st.previousForm=null;
  st.vars['아는 모양 셋']=shuffle(st.known).join(', ');
  st.vars['아는 모양']=st.known.join(', ');st.vars['모르는 모양']=st.unknown.join(', ');
 }
 function selectPaper(st){
  const seen=st.seenForms,options=[...st.known,...st.unknown].filter(x=>x!==st.previousForm);
  const seenKnown=seen.some(x=>st.known.includes(x)),seenUnknown=seen.some(x=>st.unknown.includes(x));
  let pool;
  if(seen.length===4)pool=seen.filter(x=>x!==st.previousForm);
  else if(seen.length>=2&&!seenKnown)pool=st.known.filter(x=>!seen.includes(x)&&x!==st.previousForm);
  else if(seen.length>=2&&!seenUnknown)pool=st.unknown.filter(x=>!seen.includes(x)&&x!==st.previousForm);
  else if(seen.length>=2&&seenKnown&&seenUnknown&&Math.random()<.42)pool=seen.filter(x=>x!==st.previousForm);
  else pool=options.filter(x=>!seen.includes(x));
  if(!pool||!pool.length)pool=options.filter(x=>!seen.includes(x)).length?options.filter(x=>!seen.includes(x)):seen.filter(x=>x!==st.previousForm);
  const result=random(pool);st.previousForm=result;return result;
 }
 function createBreath(st){
  const v=st.vars;v.N=random([4,5]);v['직전 숨']='';
  st.breathPlan=['들이쉼','멎음','내쉼','멎음'];if(v.N===5)st.breathPlan.push('들이쉼');
 }
 function enter(st,next){
  const id=st.id,d=source.get(id),v=st.vars;
  st.step=next;st.choices023=null;
  if(id===9&&next===0){
   const cmd=st.flagsPlan[st.count];
   v['명령']=cmd.says;v['소리 묘사']=random(['암초에서 낮은 소리가 울린다.','암초 쪽에서 물을 건너 소리가 온다.','암초 한가운데서 소리가 퍼진다.']);
   st.choices023=cmd.options;
  }
  if(id===14&&next===0){
   const type=st.doorPlan[st.count];if(type==='wave')v['소리']='파도 소리';
   else{v['소리']=random(['북소리','노랫소리','쇠 긁는 소리'].filter(x=>x!==st.lastOther));st.lastOther=v['소리'];}
  }
  if(id===49&&next===0){
   const form=selectPaper(st);v['현재']=form;
   v['묘사']=format(random(['{현재} 종이배 하나가 다가온다.','{현재} 종이배 하나가 떠 온다.','{현재} 종이배 하나가 배 곁으로 흘러온다.']),v);
  }
  if(id===50&&next===0){
   st.breath=st.breathPlan[st.count];
   v['현재 장면의 묘사']=random(st.breath==='들이쉼'?
     ['숨을 들이쉬는 소리. 물이 부풀어 오른다.','낮고 긴 숨이 들어온다. 수면이 위로 불룩해진다.','무언가 숨을 크게 들이쉰다. 물이 부푼다.']:
     st.breath==='내쉼'?['숨을 내쉬는 소리. 물이 가라앉는다.','긴 숨이 빠져나간다. 수면이 내려앉는다.','무언가 숨을 길게 내쉰다. 물이 꺼진다.']:
     ['숨소리가 멎었다. 물이 움직이지 않는다.','숨이 끊긴 듯 고요하다. 수면이 그대로다.','숨소리가 뚝 그쳤다. 물이 제자리에 있다.']);
  }
  const sc=d.scenes[next];if(!sc)throw Error('장면이 없습니다: '+id+' '+next);
  st.sceneText=format(sc.text,v);st.order=shuffle((st.choices023||sc.choices).map((_,i)=>i));
 }
 const baseMake=makeStory014;
 makeStory014=function(lake){
  if(!lake||!ids.has(lake.id))return baseMake(lake);
  const id=lake.id,st={id,scripted:true,scriptVersion022:true,scriptVersion023:true,custom023:true,vars:{},turns:0,turnLimit:6,step:0,order:[],count:0};
  if(id===9){createFlags(st);st.turnLimit=st.vars.N+1;}
  else if(id===14){createDoor(st);st.turnLimit=st.doorPlan.length;}
  else if(id===49){createPaper(st);st.turnLimit=6;}
  else if(id===50){createBreath(st);st.turnLimit=st.vars.N+1;}
  let first=0;if(id===14&&st.doorPlan[0]==='handle')first=1;
  enter(st,first);return st;
 };
 const baseChoice=storyChoice014;
 storyChoice014=function(i){
  const st=state.lakeStory,id=state.current;
  if(state.scene!=='event'||!ids.has(id)||!st?.custom023)return baseChoice(i);
  const data=source.get(id),actual=st.order[i],op=(st.choices023||data.scenes[st.step].choices)[actual];
  if(!op)return;
  const oldStep=st.step,v=st.vars;
  let valid=!op.death;
  if(id===9&&oldStep===0)valid=actual===0;
  if(id===14){
   valid=oldStep===0?(v['소리']==='파도 소리'?actual===0:actual===2):
      oldStep===1?actual===0:oldStep===2?actual===0&&v['두드림']===2:valid;
  }
  if(id===49&&oldStep===0)valid=actual===(st.known.includes(v['현재'])?0:1);
  if(id===50&&oldStep===0)valid=actual===(st.breath==='들이쉼'||(st.breath==='멎음'&&v['직전 숨']==='들이쉼')?0:1);
  if(!valid||st.turns>=st.turnLimit)return mermaidDeath015(id);
  st.turns++;
  if(op.pass){
   completeLake(true,'호수의 경계를 건넜습니다.');return;
  }
  let next;
  if(id===9){
   const cmd=st.flagsPlan[st.count];v['청']=cmd.after.청;v['백']=cmd.after.백;
   st.count++;next=st.count>=v.N?1:0;
  }else if(id===14){
   if(oldStep===0&&v['소리']==='파도 소리')v['두드림']++;
   st.count++;const type=st.doorPlan[st.count];next=type==='exit'?2:type==='handle'?1:0;
  }else if(id===49){
   const form=v['현재'],repeated=st.seenForms.includes(form);
   st.seenForms.push(form);st.count++;next=repeated?1:0;
  }else if(id===50){
   if(st.breath!=='멎음')v['직전 숨']=st.breath;
   st.count++;next=st.count>=v.N?1:0;
  }
  if(next===undefined)return mermaidDeath015(id);
  enter(st,next);
 };
})();

// 대호수 시뮬레이터의 항해 규칙 v024
(function(){
 const ids=new Map(lakes.map(d=>[d.id,d])), pick=a=>a[rng(a.length)];
 const beforeMake=makeStory014;
 makeStory014=function(lake){
  if(lake?.id===37){
   const d=ids.get(37),M=rng(2);
   const st={id:37,scripted:true,scriptVersion022:true,rulesRevision024:true,custom37v024:true,
    step:0,turns:0,turnLimit:M+3+rng(4-M),vars:{M,'센 수':pick(['다섯','일곱','열']),
     '거짓 말':pick(['찾았다.','거기 있는 거 다 보여.','이제 나와도 돼.'])},
    plan:M===1?shuffle([1,2]):[1],visited37:0,order:shuffle([0,1,2,3])};
   st.sceneText=String(d.scenes[0].text).replace(/\{([^{}]+)\}/g,(_,k)=>st.vars[k]??'{'+k+'}');
   return st;
  }
  if(!lake||lake.id!==8){
   const original=beforeMake(lake);
   if(original&&[9,14,50].includes(lake?.id)){
    const min=original.turnLimit;
    if(min<3||min>6)throw Error('특수 호수 체류 상한이 범위를 벗어났습니다: '+lake.id);
    original.turnLimit=min+rng(7-min);
   }
   if(original)original.rulesRevision024=true;
   return original;
  }
  const lakeScript=ids.get(8);
  const st={
   id:8,scripted:true,scriptVersion022:true,rulesRevision024:true,custom024:true,
   step:0,turns:0,turnLimit:5+rng(2),waited:0,vars:{},order:[],sceneText:lakeScript.scenes[0].text
  };
  st.order=shuffle([0,1,2,3]);return st;
 };
 const beforeChoice=storyChoice014;
 storyChoice014=function(i){
  const st=state.lakeStory;
  if(state.scene==='event'&&state.current===37&&st?.custom37v024){
   const chosen=st.order[i],prior=st.step;
   if(chosen!==0||st.turns>=st.turnLimit)return mermaidDeath015(37);
   const option=ids.get(37).scenes[st.step].choices[0];
   st.turns++;
   if(option.pass){
    
    completeLake(true,'호수의 경계를 건넜습니다.');return;
   }
   if(prior===0)st.step=st.plan[0];
   else if(prior===1||prior===2){
    st.visited37++;
    st.step=st.visited37>=st.plan.length?3:st.plan[st.visited37];
   }else return mermaidDeath015(37);
   const scene=ids.get(37).scenes[st.step];
   st.sceneText=String(scene.text).replace(/\{([^{}]+)\}/g,(_,k)=>st.vars[k]??'{'+k+'}');
   st.order=shuffle(scene.choices.map((_,j)=>j));
   return;
  }
  if(state.scene!=='event'||state.current!==8||!st?.custom024)return beforeChoice(i);
  const d=ids.get(8),selected=st.order[i];
  if(!Number.isInteger(selected))return;
  // 네 번 기다리는 행동 외의 선택은 모두 금기이며, 다섯 번째 행동으로만 호수를 통과합니다.
  if(selected!==0||st.turns>=st.turnLimit)return mermaidDeath015(8);
  st.turns++;
  if(st.waited>=4){
   
   completeLake(true,'호수의 경계를 건넜습니다.');
   return;
  }
  st.waited++;
 };
})();
/* 대호수 · 이펙트용 결(노이즈) 텍스처를 한 번만 구워 두는 도우미
   움직이는 몸(팔 · 날개 · 열수공)에 feTurbulence 필터를 걸면 매 프레임 필터를 다시 계산해 프레임이 무거워진다.
   같은 느낌의 결을 캔버스에 한 번 그려 이미지로 만들어 두고, 장면은 <pattern>으로 채워 쓴다(필터 없음).
   FxNoise.url(key,{size,cell,oct,rgb:[r,g,b],lo,hi,stretch:[sx,sy]}) → data:image/png (동기, 캐시)
   FxNoise.pattern(id,key,opt,w,h) → '<pattern …><image …/></pattern>' */
(function(){
'use strict';
const cache={};
function rnd(seed){let x=seed>>>0||1;return ()=>((x=(x*1664525+1013904223)>>>0)/4294967296);}
function url(key,o){
 if(cache[key])return cache[key];
 const opt=o||{},S=opt.size||256,oct=opt.oct||3,rgb=opt.rgb||[0,0,0],lo=opt.lo==null?.45:opt.lo,hi=opt.hi==null?.85:opt.hi,st=opt.stretch||[1,1];
 let data='';
 try{
  const c=document.createElement('canvas');c.width=S;c.height=S;const x=c.getContext('2d');
  const acc=new Float32Array(S*S);let amp=1,tot=0;const r=rnd(opt.seed||7);
  for(let k=0;k<oct;k++){
   const cell=Math.max(2,(opt.cell||48)/Math.pow(2,k)),nx=Math.ceil(S/cell/st[0])+1,ny=Math.ceil(S/cell/st[1])+1;
   const g=new Float32Array(nx*ny);for(let i=0;i<g.length;i++)g[i]=r();
   // 이어지는(타일) 값 노이즈: 가장자리 격자를 맞춤
   const W2=nx-1,H2=ny-1;
   for(let py=0;py<S;py++){const fy=py/S*H2,iy=Math.floor(fy),ty=fy-iy,sy=ty*ty*(3-2*ty);
    for(let px=0;px<S;px++){const fx=px/S*W2,ix=Math.floor(fx),tx=fx-ix,sx=tx*tx*(3-2*tx);
     const i0=(iy%H2)*nx,i1=((iy+1)%H2)*nx,a=g[i0+ix%W2],b=g[i0+(ix+1)%W2],c2=g[i1+ix%W2],d=g[i1+(ix+1)%W2];
     acc[py*S+px]+=amp*((a+(b-a)*sx)+((c2+(d-c2)*sx)-(a+(b-a)*sx))*sy);}}
   tot+=amp;amp*=.5;
  }
  const img=x.createImageData(S,S);
  for(let i=0;i<S*S;i++){const v=acc[i]/tot,al=Math.max(0,Math.min(1,(v-lo)/(hi-lo)));img.data[i*4]=rgb[0];img.data[i*4+1]=rgb[1];img.data[i*4+2]=rgb[2];img.data[i*4+3]=Math.round(al*255);}
  x.putImageData(img,0,0);data=c.toDataURL('image/png');
 }catch(e){data='';}
 return cache[key]=data;
}
function pattern(id,key,opt,w,h){
 const u=url(key,opt);if(!u)return '';
 const W=w||256,H=h||256;
 return '<pattern id="'+id+'" patternUnits="userSpaceOnUse" width="'+W+'" height="'+H+'"><image href="'+u+'" width="'+W+'" height="'+H+'" preserveAspectRatio="none"/></pattern>';
}
window.FxNoise={url,pattern};
})();
 const W=800,H=200,SEA=132;          // viewBox 크기와 기준 수면 높이
 const ENTER_SECONDS=8;              // 화면 왼쪽 밖에서 노 저어 들어와 중앙에 닿기까지(모든 호수 공통)
 const ENTER_FROM=300;               // 중앙에서 왼쪽으로 떨어진 출발 거리(화면 밖)
 const STEP=20;                      // 수면 곡선 표본 간격
 const reduceMotion=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

 // 기본 테마. 다음 단계에서 호수 색(def.hex)·이름(def.name)에 따라 값을 바꾼다.
 const DEFAULT_THEME={
  skyTop:'#060c16',skyMid:'#0d1c29',skyHorizon:'#1b3846', // 밤하늘
  moon:'#8299a0',                                           // 달무리
  seaTop:'#214958',seaMid:'#092331',seaBottom:'#030c18',    // 너울(창백의 향유고래 바다와 같은 색)
  crest:'#abc8c7',swell:'#71a3ad',hatch:'#d5f4d9',          // 물마루 · 먼 물결 · 물결 결
  boat:'#040608',rim:'#a5b5ae',                             // 배 실루엣 · 옅은 윤곽선
  lamp:'#ffbf47',lampCore:'#ffe39a',                        // 뱃머리 등불
  bob:1,drift:1                                             // 흔들림 · 표류 세기
 };
 const FX=window.GREAT_LAKE_FX=window.GREAT_LAKE_FX||{};
 FX.theme=FX.theme||function(lake,def){return {};};
 FX.ENTER_SECONDS=ENTER_SECONDS;   // 호수별 층이 '배가 도착한 뒤'를 계산할 때 씀

 // 강철 쪽배: 오른쪽이 뱃머리. 원점은 수면에 닿는 선체 중앙.
 const LAMP=[51,-18.5];
 const HULL='M-50,-11 L-44,-8 L38,-8 Q47,-9 55,-17 L52,-9 Q47,3 33,6 L-34,6 Q-46,4 -50,-11 Z';
 const BOAT=
  '<circle cx="'+LAMP[0]+'" cy="'+LAMP[1]+'" r="26" class="lfx-lampglow" fill="url(#lfxLampGlow)"/>'+
  '<path d="M-3,-50 L46,-12 M-3,-50 L-46,-10" class="lfx-stay"/>'+
  '<path d="M-3,-17 L-3,-53" class="lfx-mast"/>'+
  '<path d="M-3,-47 L-17,-47" class="lfx-mast thin"/>'+
  '<path d="M45,-8 L45,-25 L'+LAMP[0]+',-25 L'+LAMP[0]+',-22" class="lfx-mast thin"/>'+
  '<rect x="-14" y="-17" width="22" height="9" rx="1.5" class="lfx-hull"/>'+
  '<path d="'+HULL+'" class="lfx-hull"/>'+
  '<path d="M-44,-8 L38,-8" class="lfx-deck"/>'+
  '<rect x="'+(LAMP[0]-2.6)+'" y="'+(LAMP[1]-3)+'" width="5.2" height="6.2" rx="1.2" class="lfx-lamp"/>'+
  '<path d="M'+(LAMP[0]-3.4)+','+(LAMP[1]-3.2)+' L'+(LAMP[0]+3.4)+','+(LAMP[1]-3.2)+' M'+(LAMP[0]-2.6)+','+(LAMP[1]+3.4)+' L'+(LAMP[0]+2.6)+','+(LAMP[1]+3.4)+'" class="lfx-mast thin"/>';

 // 너울: 큰 물결 위에 작은 물결 두 겹을 얹는다. 배는 이 곡선을 그대로 탄다.
 let SURF_MOD=null;
 function surf(x,t,a){
  return SEA+(SURF_MOD?SURF_MOD(x,t,a):0)   // 호수별로 수면 전체가 부풀었다 가라앉는 등(층의 surfMod)
   +Math.sin(x*0.0062+0.8)*5            // 화면을 가로지르는 느린 언덕
   +Math.sin(x*0.0115-t*0.85)*3.4*a     // 밀려오는 너울
   +Math.sin(x*0.029+t*1.35+1.3)*1.3*a; // 잔물결
 }
 function surfPath(t,a,dy){
  let d='';
  for(let x=-STEP;x<=W+STEP;x+=STEP)d+=(d?' L':'M')+x+','+(surf(x,t,a)+dy).toFixed(1);
  return d;
 }
 // 먼 바다의 곡선 물결(창백의 향유고래 장면의 Q 곡선 물결을 시간에 따라 움직인 것)
 function farLine(i,t,a){
  const base=SEA+20+i*i*6+i*9,amp=(2.4+i*1.6)*a,k=0.008-i*0.0012,sp=(0.35+i*0.22)*(i%2?-1:1);
  let d='';
  for(let x=-STEP;x<=W+STEP;x+=STEP)d+=(d?' L':'M')+x+','+(base+Math.sin(x*k+t*sp+i*1.9)*amp+Math.sin(x*0.004+i)*4).toFixed(1);
  return d;
 }

 function panel(lake, waking=false){
  const B=BOAT;
  const th=Object.assign({},DEFAULT_THEME,FX.theme(lake,lake)||{});
  const v='--lfx-boat:'+th.boat+';--lfx-rim:'+th.rim+';--lfx-crest:'+th.crest+';--lfx-swell:'+th.swell+';--lfx-lamp:'+th.lamp+';--lfx-lamp-core:'+th.lampCore;
  const LY=(FX.layers&&FX.layers[lake.id])||null,ly=k=>{try{return LY&&LY[k]?LY[k](th):'';}catch(e){return '';}};
  const title=waking || lake.id===8 ? '' : '21-'+String(lake.id).padStart(2,'0')+' · '+lake.name;
  let far='';for(let i=0;i<3;i++)far+='<path class="lfx-far" data-i="'+i+'" style="stroke-opacity:'+(0.3-i*0.06).toFixed(2)+';stroke-width:'+(1.4+i*0.5).toFixed(1)+'"/>';
  return '<div class="lakefx" aria-hidden="true"'+(waking?' data-waking="1"':'')+' data-lake="'+lake.id+'" data-bob="'+th.bob+'" data-drift="'+th.drift+'" style="'+v+'">'+
   '<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice" focusable="false">'+
   '<defs>'+
    '<linearGradient id="lfxSky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+th.skyTop+'"/><stop offset=".55" stop-color="'+th.skyMid+'"/><stop offset="1" stop-color="'+th.skyHorizon+'"/></linearGradient>'+
    '<linearGradient id="lfxSea" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="'+th.seaTop+'"/><stop offset=".55" stop-color="'+th.seaMid+'"/><stop offset="1" stop-color="'+th.seaBottom+'"/></linearGradient>'+
    '<radialGradient id="lfxLampGlow"><stop stop-color="'+th.lamp+'" stop-opacity=".95"/><stop offset=".22" stop-color="'+th.lamp+'" stop-opacity=".42"/><stop offset=".6" stop-color="'+th.lamp+'" stop-opacity=".08"/><stop offset="1" stop-color="'+th.lamp+'" stop-opacity="0"/></radialGradient>'+
    '<pattern id="lfxHatch" width="15" height="10" patternUnits="userSpaceOnUse"><path d="M0 9 L15 7" stroke="'+th.hatch+'" stroke-opacity=".1" fill="none"/></pattern>'+
    '<radialGradient id="lfxMoon"><stop stop-color="'+th.moon+'" stop-opacity=".26"/><stop offset=".18" stop-color="'+th.moon+'" stop-opacity=".13"/><stop offset=".5" stop-color="'+th.moon+'" stop-opacity=".045"/><stop offset="1" stop-color="'+th.moon+'" stop-opacity="0"/></radialGradient>'+
    '<filter id="lfxSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.5"/></filter>'+
    '<filter id="lfxGlint" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="2.4 1"/></filter>'+
    '<clipPath id="lfxAbove"><path class="lfx-clip-above"/></clipPath>'+
    '<clipPath id="lfxBelow"><path class="lfx-clip-below"/></clipPath>'+
   '</defs>'+
   '<rect width="'+W+'" height="'+H+'" fill="url(#lfxSky)"/>'+
   '<circle cx="640" cy="30" r="190" fill="url(#lfxMoon)"/>'+
   ly('sky')+
   '<path d="M0 '+(SEA-14)+' Q150 '+(SEA-24)+' 300 '+(SEA-15)+' T800 '+(SEA-18)+'" class="lfx-horizon"/>'+
   '<g class="lfx-mist"><rect x="-200" y="'+(SEA-34)+'" width="'+(W+400)+'" height="26" rx="13"/></g>'+
   '<path class="lfx-water" fill="url(#lfxSea)"/>'+
   '<rect y="'+(SEA-10)+'" width="'+W+'" height="'+(H-SEA+10)+'" fill="url(#lfxHatch)" opacity=".4" clip-path="url(#lfxBelow)"/>'+
   ly('under')+
   '<g class="lfx-fars">'+far+'</g>'+
   '<g clip-path="url(#lfxBelow)"><g class="lfx-reflection" filter="url(#lfxSoft)">'+B+'</g></g>'+
   '<ellipse class="lfx-glint" rx="18" ry="2.8" fill="'+th.lamp+'" filter="url(#lfxGlint)"/>'+
   '<g class="lfx-ripples"><path class="lfx-ripple"/><path class="lfx-ripple"/></g>'+
   '<g class="lfx-wake"><path/><path/><path/><path class="lfx-bow"/></g>'+
   '<g clip-path="url(#lfxAbove)"><g class="lfx-boat">'+B+'</g></g>'+
   '<path class="lfx-crest"/>'+ly('surface')+
   '</svg>'+
   '<span class="lfx-corner"></span><span class="lfx-grain"></span><span class="lfx-vignette"></span>'+
   '<span class="lfx-top">'+escapeText(title)+'</span>'+
   '</div>';
 }

 const $$=(el,sel)=>el.querySelectorAll(sel);
 function paint(el,t){
  // '애니메이션 줄이기'(Windows 애니메이션 효과 끔 등)에서도 멈추지 않고,
  // 진입 미끄러짐만 생략한 채 조금 더 잔잔하게 떠 있는다.
  const calm=reduceMotion?0.6:1;
  const a=(+el.dataset.bob||1)*calm,drift=(+el.dataset.drift||1)*calm;
  {const L=FX.layers&&FX.layers[+el.dataset.lake];SURF_MOD=(L&&typeof L.surfMod==='function')?L.surfMod:null;}
  // 진입: 이미 노 저어 오던 배가 화면 왼쪽 밖에서 들어와 점점 느려지며 중앙에 멈춘다
  // 처음 60%는 일정한 빠르기로 나아가고(거리의 70%), 나머지는 천천히 느려지며 중앙에 멈춘다
  const ek=el.dataset.waking ? 1 : Math.min(1,Math.max(0,t/ENTER_SECONDS));
  // 진입 연출은 컴퓨터의 '애니메이션 줄이기(애니메이션 효과 끔)' 설정과 상관없이 항상 보여 준다
  const enter=ek<.6?ek/.6*.7:.7+.3*(1-Math.pow(1-(ek-.6)/.4,2));
  const speed=ek<.6?1:Math.max(0,1-(ek-.6)/.4);   // 0~1: 물살 가르는 세기

  // 수면
  const line=surfPath(t,a,0);
  const water=line+' L'+(W+STEP)+','+H+' L'+(-STEP)+','+H+' Z';
  el.querySelector('.lfx-water').setAttribute('d',water);
  el.querySelector('.lfx-crest').setAttribute('d',line);
  el.querySelector('.lfx-clip-above').setAttribute('d',surfPath(t,a,1.6)+' L'+(W+STEP)+',0 L'+(-STEP)+',0 Z');
  el.querySelector('.lfx-clip-below').setAttribute('d',surfPath(t,a,1.6)+' L'+(W+STEP)+','+H+' L'+(-STEP)+','+H+' Z');
  $$(el,'.lfx-far').forEach(p=>p.setAttribute('d',farLine(+p.dataset.i,t,a)));

  // 배: 왼쪽 안개에서 천천히 나와 중앙 부근에서 너울을 탄다.
  const x=W/2-40-(1-enter)*ENTER_FROM+Math.sin(t*0.21)*42*drift*enter;
  const y=surf(x,t,a)+0.8+Math.sin(t*1.9)*0.7*a;
  const slope=(surf(x+18,t,a)-surf(x-18,t,a))/36;
  const roll=Math.atan(slope)*180/Math.PI*0.9+Math.sin(t*1.25+0.6)*1.6*a;
  const s=0.92;
  const boat=el.querySelector('.lfx-boat'),ref=el.querySelector('.lfx-reflection');
  boat.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+') rotate('+roll.toFixed(2)+') scale('+s+')');
  ref.setAttribute('transform','translate('+x.toFixed(2)+' '+(y+1.5).toFixed(2)+') rotate('+(-roll).toFixed(2)+') scale('+s+' '+(-s*0.8)+')');
  ref.style.opacity=(0.3*enter).toFixed(3);
  boat.style.opacity='1';
  // 뱃자국: 움직이는 동안 고물 뒤로 V자 물결이 벌어지며 남고, 뱃머리에 물이 갈라진다(멈추면 사라짐)
  const wk=el.querySelectorAll('.lfx-wake path');
  if(wk.length){
   const sx=x-46*s,len=40+150*speed;
   for(let k=0;k<3;k++){const p=wk[k],side=k===2?0:k?1:-1;let d='';
    for(let j=0;j<=10;j++){const u=j/10,xx=sx-u*len,yy=surf(xx,t,a)+1.5+side*u*(6+4*speed)+(side?0:u*1.2)+Math.sin(u*9-t*6+k)*.5*u;d+=(j?' L':'M')+xx.toFixed(1)+','+yy.toFixed(1);}
    p.setAttribute('d',d);p.style.strokeOpacity=((k===2?.35:.55)*speed).toFixed(3);p.style.strokeWidth=(k===2?2.4:1.2).toFixed(1);}
   const bw=wk[3],bx=x+50*s,by=surf(bx,t,a);
   bw.setAttribute('d','M'+(bx-6).toFixed(1)+','+(by+1).toFixed(1)+' Q'+(bx+2).toFixed(1)+','+(by-3*speed-1).toFixed(1)+' '+(bx+8+6*speed).toFixed(1)+','+(by+1.5).toFixed(1));
   bw.style.strokeOpacity=(.7*speed).toFixed(3);
  }

  // 배 주위로 퍼지는 물결: 수면 곡선을 따라 그린 짧은 호
  $$(el,'.lfx-ripple').forEach((r,i)=>{
   const p=((t/3.4)+i*0.5)%1,half=48+p*70,lift=2+p*3;
   let d='';
   for(let k=-6;k<=6;k++){const xx=x+4+half*k/6,yy=surf(xx,t,a)+lift*(1-Math.pow(k/6,2))*0.6+1;d+=(d?' L':'M')+xx.toFixed(1)+','+yy.toFixed(1);}
   r.setAttribute('d',d);
   r.style.strokeOpacity=((1-p)*0.34*enter).toFixed(3);
  });

  // 등불: 불꽃처럼 미세하게 일렁이고, 바로 아래 수면에 따스한 빛이 비친다.
  const flick=0.86+Math.sin(t*7.3)*0.05+Math.sin(t*12.9+1.7)*0.04+Math.sin(t*2.1)*0.05;
  $$(el,'.lfx-lampglow').forEach(g=>g.style.opacity=flick.toFixed(3));
  const glint=el.querySelector('.lfx-glint'),r=roll*Math.PI/180;
  const lx=x+s*(LAMP[0]*Math.cos(r)-LAMP[1]*Math.sin(r));
  glint.setAttribute('cx',lx.toFixed(1));glint.setAttribute('cy',(surf(lx,t,a)+6).toFixed(1));
  glint.style.opacity=(0.42*flick*enter).toFixed(3);

  const LY=FX.layers&&FX.layers[+el.dataset.lake];
  if(LY&&LY.paint)LY.paint(el,{t,a,enter,x,y,roll,s,surf,W,H,SEA,calm});
  const mist=el.querySelector('.lfx-mist');
  mist.setAttribute('transform','translate('+(Math.sin(t*0.07)*60).toFixed(1)+' 0)');
 }
/* Great Lake v0.2.5 · 호수별 진입 장면 테마
   lake-boat-fx-v019.js 의 GREAT_LAKE_FX 에 호수마다 색(theme)과 추가 층(layers)을 붙인다.
   layers[id] = { sky(th), under(th), surface(th) → SVG 문자열, paint(el, ctx) → 매 프레임 갱신 }
   · sky: 하늘(달무리 위, 수평선 아래)  · under: 수면 아래(물 채움 위, 배 그림자 아래)  · surface: 물마루 위
   움직이는 요소에는 필터를 걸지 않는다(프레임 유지). */
(function(){
 'use strict';
 const FX=window.GREAT_LAKE_FX=window.GREAT_LAKE_FX||{};
 const THEMES=FX.themes=FX.themes||{};
 const LAYERS=FX.layers=FX.layers||{};
 const prevTheme=FX.theme||function(){return {};};
 FX.theme=function(lake,def){return Object.assign({},prevTheme(lake,def)||{},THEMES[lake&&lake.id]||{});};
 const f1=n=>n.toFixed(1);

 /* ───────── 21-01 · 붉은 호수 ─────────
    「물이 붉게 일렁인다. 배 밑으로 붉은 것이 지나간다. 한참을 보아도 끝이 없다.」
    · 물: 검붉은 바다. 물마루를 따라 붉은 빛이 일렁이고, 물속엔 붉은 빛줄기가 흔들린다.
    · 배 밑: 비늘 덮인 거대한 몸통이 화면 끝에서 끝까지 가로질러 끝없이 흘러간다(머리도 꼬리도 보이지 않는다).
      몸통은 물결치듯 굽이치고, 등지느러미 마디가 스쳐 지나가며, 비늘에 빛이 걸려 반짝인다.
    · 몸통이 지나가며 물을 밀어 올려 수면에 넓은 너울 자국과 작은 거품이 오른다. */
 THEMES[1]={
  skyTop:'#08040a',skyMid:'#1a0910',skyHorizon:'#4a121b',
  moon:'#d39088',
  seaTop:'#6e1823',seaMid:'#3c0a14',seaBottom:'#150309',
  crest:'#f3b7ad',swell:'#c95a62',hatch:'#ffd4c9',
  boat:'#070305',rim:'#d7aaa3',
  lamp:'#ffb04a',lampCore:'#ffe0a0',
  bob:1.15,drift:.9
 };
 const R={
  speed:46,          // 몸통이 흘러가는 속도(왼쪽으로, 단위/초)
  depth:34,          // 수면 아래 몸통 중심 깊이
  half:15.5,         // 몸통 두께의 절반
  x0:90,x1:710,      // 계산 범위(데스크톱·모바일 보이는 폭보다 넉넉히)
  step:10
 };
 // 몸통 중심선: 오른쪽에서 왼쪽으로 진행하는 굽이 + 아주 느린 오르내림
 function spine(x,t){
  const u=x+t*R.speed;
  return R.depth+Math.sin(u*0.0105)*6.5+Math.sin(u*0.0041+1.2)*4+Math.sin(t*0.27)*3;
 }
 function halfAt(x,t){
  const u=x+t*R.speed;
  return R.half*(1+Math.sin(u*0.0062+.7)*.09+Math.sin(t*0.31)*.07);
 }
 LAYERS[1]={
  sky(th){
   // 수평선 근처에 붉은 노을 같은 기운, 하늘 높은 곳에 흐린 붉은 구름 띠
   return '<defs>'+
     '<linearGradient id="rlHaze" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7a1c26" stop-opacity="0"/><stop offset=".7" stop-color="#8a2430" stop-opacity=".28"/><stop offset="1" stop-color="#b6404a" stop-opacity=".42"/></linearGradient>'+
     '<radialGradient id="rlSun" cx=".5" cy="1" r=".6"><stop stop-color="#c8505a" stop-opacity=".35"/><stop offset=".5" stop-color="#7a1c26" stop-opacity=".12"/><stop offset="1" stop-color="#3a0a12" stop-opacity="0"/></radialGradient>'+
    '</defs>'+
    '<rect x="0" y="62" width="800" height="72" fill="url(#rlHaze)"/>'+
    '<ellipse cx="400" cy="132" rx="420" ry="70" fill="url(#rlSun)"/>'+
    '<radialGradient id="rlCloud"><stop stop-color="#b04a54" stop-opacity=".16"/><stop offset=".6" stop-color="#8a2a36" stop-opacity=".06"/><stop offset="1" stop-color="#5a1420" stop-opacity="0"/></radialGradient>'+
    '<g class="rl-cloud">'+
     '<ellipse cx="250" cy="52" rx="150" ry="9" fill="url(#rlCloud)"/>'+
     '<ellipse cx="470" cy="40" rx="110" ry="6" fill="url(#rlCloud)"/>'+
     '<ellipse cx="560" cy="84" rx="170" ry="8" fill="url(#rlCloud)"/>'+
     '<ellipse cx="330" cy="98" rx="120" ry="5" fill="url(#rlCloud)"/>'+
    '</g>';
  },
  under(th){
   const scaleRows=5;let rows='';
   for(let i=0;i<scaleRows;i++)rows+='<path class="rl-scales" data-r="'+i+'"/>';
   return '<defs>'+
     '<linearGradient id="rlBody" x1="0" y1="0" x2="0" y2="1">'+
      '<stop stop-color="#5a0d18"/><stop offset=".28" stop-color="#9a2230"/><stop offset=".5" stop-color="#c23a46"/><stop offset=".72" stop-color="#8e1e2b"/><stop offset="1" stop-color="#3e0710"/></linearGradient>'+
     '<linearGradient id="rlVeil" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5c121d" stop-opacity=".62"/><stop offset=".45" stop-color="#3a0a14" stop-opacity=".34"/><stop offset="1" stop-color="#14030a" stop-opacity=".72"/></linearGradient>'+
     '<linearGradient id="rlRay" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff8a80" stop-opacity=".9"/><stop offset=".5" stop-color="#e05a60" stop-opacity=".3"/><stop offset="1" stop-color="#a02a34" stop-opacity="0"/></linearGradient>'+
     '<linearGradient id="rlFin" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#5e0e1a" stop-opacity=".95"/><stop offset="1" stop-color="#c0404c" stop-opacity=".35"/></linearGradient>'+
     '<linearGradient id="rlSide" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#14030a" stop-opacity=".95"/><stop offset=".22" stop-color="#14030a" stop-opacity="0"/><stop offset=".78" stop-color="#14030a" stop-opacity="0"/><stop offset="1" stop-color="#14030a" stop-opacity=".95"/></linearGradient>'+
    '</defs>'+
    '<g class="rl-beast">'+
     '<path class="rl-shadow"/>'+                // 몸통 둘레 흐린 그늘(물이 어두워지는 범위)
     '<path class="rl-body" fill="url(#rlBody)"/>'+
     '<g class="rl-scale-g">'+rows+'</g>'+
     '<path class="rl-belly"/>'+                 // 배 쪽 옅은 선
     '<path class="rl-ridge"/>'+                 // 등줄기
     '<path class="rl-fins" fill="url(#rlFin)"/><path class="rl-fin-rays"/>'+ // 등지느러미(막과 살)
     '<g class="rl-glints"><ellipse/><ellipse/><ellipse/><ellipse/><ellipse/><ellipse/></g>'+
    '</g>'+
    '<path class="rl-veil" fill="url(#rlVeil)"/>'+     // 몸통을 덮는 물빛(물속에 있는 느낌)
    '<g class="rl-caustic" fill="url(#rlRay)"><path/><path/><path/><path/></g>'+ // 물속에 흔들리는 붉은 빛줄기
    '<rect x="0" y="120" width="800" height="80" fill="url(#rlSide)"/>';
  },
  surface(th){
   let gl='';for(let i=0;i<16;i++)gl+='<ellipse/>';
   return '<defs><radialGradient id="rlGlim"><stop stop-color="#ffe2d6" stop-opacity=".95"/><stop offset=".35" stop-color="#ff9a8c" stop-opacity=".45"/><stop offset="1" stop-color="#ff6a66" stop-opacity="0"/></radialGradient></defs>'+
    '<g class="rl-glim">'+gl+'</g><path class="rl-swell"/><path class="rl-swell b"/>'+
    '<g class="rl-bubbles"><circle/><circle/><circle/><circle/><circle/><circle/><circle/></g>'+
    '<g class="rl-pops"><ellipse/><ellipse/><ellipse/></g>';
  },
  paint(el,c){
   const {t,a,surf,SEA}=c;
   const appear=Math.min(1,Math.max(0,(t-.6)/3.2));           // 진입 직후 물속에서 서서히 떠오름
   const near=.5+.5*Math.sin(t*0.27);                            // 몸통이 수면 가까이 오를수록 진하게
   const top=[],bot=[];
   for(let x=R.x0;x<=R.x1;x+=R.step){
    const sy=SEA+spine(x,t),h=halfAt(x,t);
    top.push(f1(x)+','+f1(sy-h));bot.push(f1(x)+','+f1(sy+h));
   }
   const body='M'+top.join(' L')+' L'+bot.reverse().join(' L')+' Z';
   const q=el.querySelector.bind(el);
   q('.rl-body').setAttribute('d',body);
   q('.rl-beast').style.opacity=(appear*(.72+.28*near)).toFixed(3);
   // 그늘: 몸통보다 넓은 띠
   const shTop=[],shBot=[];
   for(let x=R.x0;x<=R.x1;x+=R.step*2){const sy=SEA+spine(x,t),h=halfAt(x,t)*1.75;shTop.push(f1(x)+','+f1(sy-h));shBot.push(f1(x)+','+f1(sy+h+3));}
   q('.rl-shadow').setAttribute('d','M'+shTop.join(' L')+' L'+shBot.reverse().join(' L')+' Z');
   // 등줄기 · 배 쪽 선
   let ridge='',belly='';
   for(let x=R.x0;x<=R.x1;x+=R.step){const sy=SEA+spine(x,t),h=halfAt(x,t);ridge+=(ridge?' L':'M')+f1(x)+','+f1(sy-h*.18);belly+=(belly?' L':'M')+f1(x)+','+f1(sy+h*.72);}
   q('.rl-ridge').setAttribute('d',ridge);q('.rl-belly').setAttribute('d',belly);
   // 비늘: 몸통 굽이를 따라 줄지어, 몸통과 같은 속도로 흘러간다. 각 비늘은 꼬리쪽(오른쪽)으로 열린 반달.
   const SP=11,shift=(t*R.speed)%SP;
   el.querySelectorAll('.rl-scales').forEach(p=>{
    const r=+p.dataset.r,off=(r-2)*.36,stag=(r%2)*SP/2;let d='';
    for(let x=R.x0-SP+((-shift+stag)%SP+SP)%SP;x<=R.x1;x+=SP){
     const sy=SEA+spine(x,t),h=halfAt(x,t),y=sy+off*h*1.05,w=SP*.62,k=h*.24*(1-Math.abs(off)*.5);
     d+='M'+f1(x)+','+f1(y-k)+' Q'+f1(x+w)+','+f1(y)+' '+f1(x)+','+f1(y+k);
    }
    p.setAttribute('d',d);
   });
   // 등지느러미 마디: 일정 간격으로 등에 솟은 가시가 스쳐 지나감
   const FS=88,fsh=(t*R.speed)%FS;let fins='',rays='';
   for(let x=R.x0-FS+(FS-fsh);x<=R.x1;x+=FS){
    const L=30,wob=Math.sin(t*2.2+x*.05)*1.6,P=u=>{const xx=x+u*L,sy=SEA+spine(xx,t),h=halfAt(xx,t);return [xx,sy-h*.5,h];};
    const b0=P(0),b1=P(1),hm=P(.3)[2];
    const tip=[x+L*.55+wob,P(.4)[1]-hm*1.05],tail=[x+L*1.05+wob*.6,P(.9)[1]-hm*.32];
    fins+='M'+f1(b0[0])+','+f1(b0[1])+' Q'+f1(x+L*.12)+','+f1(tip[1]+2)+' '+f1(tip[0])+','+f1(tip[1])+' Q'+f1(x+L*.8)+','+f1(tip[1]+hm*.35)+' '+f1(tail[0])+','+f1(tail[1])+' L'+f1(b1[0])+','+f1(b1[1])+' Z';
    for(let j=1;j<=4;j++){const u=j/5,bp=P(u*.92),tp=[b0[0]+(tip[0]-b0[0])*(.4+u*.9),tip[1]+(tail[1]-tip[1])*Math.max(0,u*1.3-.25)];rays+='M'+f1(bp[0])+','+f1(bp[1])+' L'+f1(tp[0])+','+f1(tp[1]+1);}
   }
   q('.rl-fin-rays').setAttribute('d',rays);
   q('.rl-fins').setAttribute('d',fins);
   // 비늘에 걸린 빛: 정해진 자리에서 몸통과 함께 흐르며 잠깐씩 반짝
   el.querySelectorAll('.rl-glints ellipse').forEach((g,i)=>{
    const span=R.x1-R.x0,x=R.x0+((i*span/6+137*i-t*R.speed)%span+span)%span;
    const sy=SEA+spine(x,t),h=halfAt(x,t),y=sy+((i*37)%5-2)*h*.3;
    const tw=Math.max(0,Math.sin(t*(1.7+i*.31)+i*2.1));
    g.setAttribute('cx',f1(x));g.setAttribute('cy',f1(y));g.setAttribute('rx',f1(2.5+tw*6));g.setAttribute('ry',f1(.9+tw*1.4));g.setAttribute('fill','url(#rlGlim)');
    g.style.opacity=(Math.pow(tw,3)*.85).toFixed(3);
   });
   // 물빛 덮개: 수면 아래 전체(수면 곡선 따라)
   let veil='';for(let x=-20;x<=820;x+=20)veil+=(veil?' L':'M')+x+','+f1(surf(x,t,a)+1.5);
   q('.rl-veil').setAttribute('d',veil+' L820,200 L-20,200 Z');
   q('.rl-veil').style.opacity=(1-.35*near).toFixed(3);
   // 물속 붉은 빛줄기: 비스듬한 띠가 천천히 흔들리며 몸통 위를 훑는다
   el.querySelectorAll('.rl-caustic path').forEach((p,i)=>{
    const cx=((i*230+t*(14+i*5))%980)-90,sw=Math.sin(t*.9+i*1.7)*16;
    const y0=surf(cx,t,a)+2;
    p.setAttribute('d','M'+f1(cx)+','+f1(y0)+' L'+f1(cx+22)+','+f1(y0)+' L'+f1(cx+44+sw)+',200 L'+f1(cx+8+sw)+',200 Z');
    p.style.opacity=((.5+.5*Math.sin(t*1.3+i*2.3))*.13).toFixed(3);
   });
   // 수면 일렁임: 물마루를 따라 붉은 빛 조각이 흐른다
   el.querySelectorAll('.rl-glim ellipse').forEach((g,i)=>{
    const per=1.6+(i*.53)%1.4,ph=((t+i*.71)/per)%1,cyc=Math.floor((t+i*.71)/per);
    const gx=120+((cyc*131+i*197)%560)+ph*14,gy=surf(gx,t,a)+.4;
    const k=Math.sin(Math.PI*ph);
    g.setAttribute('cx',f1(gx));g.setAttribute('cy',f1(gy));g.setAttribute('rx',f1(3+k*9));g.setAttribute('ry',f1(.6+k*1.1));
    g.setAttribute('fill','url(#rlGlim)');g.style.opacity=(k*k*.85).toFixed(3);
   });
   // 몸통이 밀어 올린 너울 자국: 몸통 등 위 수면에 길게 번지는 두 줄
   el.querySelectorAll('.rl-swell').forEach((p,i)=>{
    let d='';for(let x=R.x0;x<=R.x1;x+=R.step){
     const s=surf(x,t,a),bump=Math.max(0,Math.sin((x+t*R.speed)*0.0105+i*.6));
     d+=(d?' L':'M')+f1(x)+','+f1(s+3.5+i*4-bump*1.6);
    }
    p.setAttribute('d',d);p.style.strokeOpacity=((.16-i*.05)*appear*(.6+.4*near)).toFixed(3);
   });
   // 거품: 몸통 등에서 올라와 수면에서 터진다
   const bub=el.querySelectorAll('.rl-bubbles circle'),pops=el.querySelectorAll('.rl-pops ellipse');
   bub.forEach((b,i)=>{
    const per=2.6+i*.37,ph=((t+i*1.13)/per)%1,seed=Math.floor((t+i*1.13)/per)+i*7;
    const bx=R.x0+80+(seed*173)%(R.x1-R.x0-160)-ph*per*R.speed*.35;
    const from=SEA+spine(bx,t)-halfAt(bx,t)*.5,to=surf(bx,t,a)+1.5,y=from+(to-from)*ph;
    b.setAttribute('cx',f1(bx+Math.sin(t*3+i)*1.2));b.setAttribute('cy',f1(y));b.setAttribute('r',f1(.45+ph*.75));
    b.style.opacity=(appear*(ph<.12?ph/.12:ph>.92?(1-ph)/.08:1)*.55).toFixed(3);
    if(i<pops.length){const pp=pops[i],pk=((t+i*1.13)/per)%1;const age=pk>.92?(pk-.92)/.08:0;
     pp.setAttribute('cx',f1(bx));pp.setAttribute('cy',f1(to));pp.setAttribute('rx',f1(1.5+age*7));pp.setAttribute('ry',f1(.5+age*1.4));pp.style.opacity=(age?(1-age)*.45*appear:0).toFixed(3);}
   });
  }
 };

 /* ───────── 21-02 · 불꽃 호수 ─────────
    「물이 다홍빛으로 일렁인다. 물 위로 불꽃이 솟는다. 불꽃이 가까운데 뜨겁지 않게 느껴진다.」
    · 물: 다홍빛 바다. 물마루를 따라 주황 빛이 번지고, 불꽃마다 물에 길게 비친다.
    · 불꽃: 수면에서 곧장 솟는 혀 모양 불길이 먼 곳·배 곁·앞쪽 세 겹으로 늘어서 있고, 사이사이 배가 지나갈 틈이 있다.
      가끔 불꽃들이 한꺼번에 수면 위로 낮게 눕혔다가 다시 일어선다.
    · 뜨겁지 않음: 연기·아지랑이·솟구치는 불티가 없다. 속은 희고 투명하며, 불티는 꽃잎처럼 천천히 내려앉는다. */
 THEMES[2]={
  skyTop:'#0a0507',skyMid:'#24110c',skyHorizon:'#6a2c15',
  moon:'#f2b48e',
  seaTop:'#b0401f',seaMid:'#621a0c',seaBottom:'#220704',
  crest:'#ffd8b0',swell:'#f38a52',hatch:'#ffe2c4',
  boat:'#080404',rim:'#f0b48c',
  lamp:'#ffc45a',lampCore:'#fff0c0',
  bob:1.05,drift:.85
 };
 // 불꽃 자리: [x, 수면에서의 깊이(앞쪽일수록 큼), 키, 너비, 혀 수]
 const FL={
  far:[[120,0,16,5,2],[175,0,22,6,3],[262,0,14,4,2],[318,0,19,5,2],[486,0,24,6,3],[545,0,15,4,2],[612,0,21,6,3],[688,0,17,5,2]],
  mid:[[205,3,48,11,3],[262,5,36,9,2],[478,4,54,12,3],[548,6,40,10,3],[628,3,46,11,3],[150,4,40,10,2],[700,5,44,11,3]],
  near:[[176,48,40,13,3],[318,56,30,11,2],[452,52,36,12,3],[600,46,42,13,3]]
 };
 // 잠깐씩 다 함께 낮게 눕는 주기(약 12초): 높이 1 → 0.22, 너비 1 → 1.5
 function lie(t){
  const c=((t+4)%12)/12;
  const k=c<.62?0:c<.72?(c-.62)/.1:c<.88?1:1-(c-.88)/.12;
  return k*k*(3-2*k);
 }
 function tongue(x,y,h,w,sway){
  const tx=x+sway,ty=y-h;
  return 'M'+f1(x-w)+','+f1(y)+
   ' C'+f1(x-w*1.15)+','+f1(y-h*.32)+' '+f1(x-w*.35+sway*.45)+','+f1(y-h*.62)+' '+f1(tx)+','+f1(ty)+
   ' C'+f1(x+w*.4+sway*.5)+','+f1(y-h*.58)+' '+f1(x+w*1.1)+','+f1(y-h*.3)+' '+f1(x+w)+','+f1(y)+
   ' Q'+f1(x)+','+f1(y+w*.3)+' '+f1(x-w)+','+f1(y)+'Z';
 }
 function flameGroup(cls,n){let s='';for(let i=0;i<n;i++)s+='<g class="fl-one '+cls+'" data-i="'+i+'"><path class="fl-o"/><path class="fl-m"/><path class="fl-c"/><path class="fl-w"/><ellipse class="fl-base"/></g>';return s;}
 const FDEFS=
  '<linearGradient id="flO" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#ff5a24" stop-opacity=".95"/><stop offset=".55" stop-color="#ff3c1e" stop-opacity=".55"/><stop offset="1" stop-color="#e02814" stop-opacity="0"/></linearGradient>'+
  '<linearGradient id="flM" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#ffb860"/><stop offset=".6" stop-color="#ff8a3a" stop-opacity=".7"/><stop offset="1" stop-color="#ff6a2a" stop-opacity="0"/></linearGradient>'+
  '<linearGradient id="flC" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#e8f6ff"/><stop offset=".18" stop-color="#fffaf0"/><stop offset=".55" stop-color="#ffe8c8" stop-opacity=".75"/><stop offset="1" stop-color="#ffd0a0" stop-opacity="0"/></linearGradient>'+
  '<radialGradient id="flGlow"><stop stop-color="#ff9a50" stop-opacity=".55"/><stop offset=".45" stop-color="#ff6a2a" stop-opacity=".18"/><stop offset="1" stop-color="#ff4a1a" stop-opacity="0"/></radialGradient>'+
  '<linearGradient id="flRef" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffc888" stop-opacity=".75"/><stop offset=".5" stop-color="#ff7a3a" stop-opacity=".3"/><stop offset="1" stop-color="#ff5a24" stop-opacity="0"/></linearGradient>';
 LAYERS[2]={
  sky(th){
   return '<defs>'+FDEFS+
     '<linearGradient id="fbHaze" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a0401c" stop-opacity="0"/><stop offset=".65" stop-color="#d0602a" stop-opacity=".2"/><stop offset="1" stop-color="#ff8a40" stop-opacity=".38"/></linearGradient>'+
    '</defs>'+
    '<rect x="0" y="70" width="800" height="66" fill="url(#fbHaze)"/>'+
    '<g class="fl-far">'+flameGroup('far',FL.far.length)+'</g>';
  },
  under(th){
   let refl='',glow='';
   for(let i=0;i<FL.mid.length+FL.far.length;i++)refl+='<path class="fl-refl"/>';
   for(let i=0;i<FL.mid.length;i++)glow+='<ellipse class="fl-glow" fill="url(#flGlow)"/>';
   return '<g class="fl-refls" fill="url(#flRef)">'+refl+'</g><g class="fl-glows">'+glow+'</g>'+
    '<g class="fl-mid">'+flameGroup('mid',FL.mid.length)+'</g>';
  },
  surface(th){
   let refl='',glow='',pet='';
   for(let i=0;i<FL.near.length;i++){refl+='<path class="fl-refl n"/>';glow+='<ellipse class="fl-glow n" fill="url(#flGlow)"/>';}
   for(let i=0;i<14;i++)pet+='<ellipse/>';
   return '<g class="fl-refls n" fill="url(#flRef)">'+refl+'</g><g class="fl-glows n">'+glow+'</g>'+
    '<g class="fl-near">'+flameGroup('near',FL.near.length)+'</g>'+
    '<g class="fl-petals">'+pet+'</g>'+
    '<path class="fl-crest"/>';
  },
  paint(el,c){
   const {t,a,surf,SEA}=c;
   const L=lie(t),appear=Math.min(1,Math.max(0,(t-.3)/2.4));
   const draw=(sel,list,tier)=>{
    el.querySelectorAll(sel).forEach(g=>{
     const i=+g.dataset.i,F=list[i];if(!F)return;
     const [x,dep,H,Wd,n]=F,seed=i*1.73+tier*5.1;
     const by=tier===0?SEA-15.5+Math.sin(x*.0062+.8)*2:surf(x,t,a)+dep+(tier===2?Math.sin(t*.9+i)*1.2:0);
     const rise=appear*(1-.78*L),wide=1+.5*L;
     const ps=g.children;let o='',m='',cc='';
     for(let k=0;k<n;k++){
      const off=(k-(n-1)/2)*Wd*.9,sd=seed+k*2.37;
      const fl=.82+.1*Math.sin(t*8.3+sd)+.07*Math.sin(t*13.1+sd*1.7)+.05*Math.sin(t*21+sd*.6);
      const h=H*(k===Math.floor(n/2)?1:.68+.12*Math.sin(sd))*fl*rise,w=Wd*(k===Math.floor(n/2)?1:.72)*wide;
      const sw=(Math.sin(t*2.1+sd)*.55+Math.sin(t*5.3+sd*1.3)*.2)*w+L*w*1.8;   // 누울 때는 한쪽으로 기울어 늘어짐
      const bx=x+off*wide;
      o+=tongue(bx,by,h,w,sw);m+=tongue(bx,by,h*.72,w*.68,sw*.8);cc+=tongue(bx,by+.5,h*.42,w*.36,sw*.55);
     }
     // 떨어져 나간 불꽃 조각: 가운데 혀 끝에서 떨어져 위로 조금 떠오르다 사라짐
     let wd='';const hm=H*rise;
     for(let k=0;k<2;k++){const per=.9+k*.37,ph=((t+seed*.31+k*.45)/per)%1,wx=x+Math.sin(t*2.1+seed)*Wd*.5+L*Wd*1.6+(k?Wd*.4:-Wd*.3),wy=by-hm*(1.02+ph*.35),ws=Wd*.28*(1-ph)*(1-.7*L);
      if(ws>.2)wd+='M'+f1(wx)+','+f1(wy-ws*2.6)+' Q'+f1(wx+ws)+','+f1(wy)+' '+f1(wx)+','+f1(wy+ws*.8)+' Q'+f1(wx-ws)+','+f1(wy)+' '+f1(wx)+','+f1(wy-ws*2.6)+'Z';}
     ps[0].setAttribute('d',o);ps[1].setAttribute('d',m);ps[2].setAttribute('d',cc);ps[3].setAttribute('d',wd);
     ps[4].setAttribute('cx',f1(x));ps[4].setAttribute('cy',f1(by+.5));ps[4].setAttribute('rx',f1(Wd*(n*.4+.3)*wide));ps[4].setAttribute('ry',f1(Wd*.22+.4));
     g.style.opacity=(appear*(tier===0?.8:1)).toFixed(3);
    });
   };
   draw('.fl-one.far',FL.far,0);draw('.fl-one.mid',FL.mid,1);draw('.fl-one.near',FL.near,2);
   // 물에 비친 불꽃: 끊어졌다 이어지는 세로 띠
   const refl=(nodes,list,tier,startIdx)=>{
    list.forEach((F,j)=>{
     const p=nodes[startIdx+j];if(!p)return;
     const [x,dep,H,Wd]=F,by=tier===0?SEA-15.5+Math.sin(x*.0062+.8)*2:surf(x,t,a)+dep;
     const len=Math.min(tier===0?10:tier===1?36:26,H*.9)*(1-.6*L)*appear,w=Wd*(tier===0?.7:1)*(1+.4*L);
     // 물결에 끊긴 비침: 위는 넓고 밝게, 아래로 갈수록 가늘게 흩어짐. 조각마다 길이·폭·흔들림이 다르다.
     let d='';const seg=8;let y=by+1.5;
     for(let s=0;s<seg;s++){
      const u=s/seg,hh=len/seg*(.45+.35*Math.sin(t*2.7+s*2.1+j*1.3)+.2),ww=w*(1.05-u*.75)*(.75+.25*Math.sin(t*3.9+s*1.37+j)),sx=Math.sin(t*2.2+s*1.1+j)*w*.4*(.3+u);
      d+='M'+f1(x-ww+sx)+','+f1(y)+' Q'+f1(x+sx)+','+f1(y-hh*.25)+' '+f1(x+ww+sx)+','+f1(y)+' Q'+f1(x+sx+ww*.2)+','+f1(y+hh*.9)+' '+f1(x-ww+sx)+','+f1(y)+'Z';
      y+=len/seg*(.9+.25*Math.sin(s*1.9+t));
     }
     p.setAttribute('d',d);p.style.opacity=((.6+.25*Math.sin(t*4+j*2))*(tier===0?.5:1)).toFixed(3);
    });
   };
   const R1=el.querySelectorAll('.fl-refls:not(.n) .fl-refl');refl(R1,FL.mid,1,0);refl(R1,FL.far,0,FL.mid.length);
   refl(el.querySelectorAll('.fl-refls.n .fl-refl'),FL.near,2,0);
   // 불꽃 밑동 둘레 빛무리(뜨겁지 않은, 고요한 빛)
   const glow=(nodes,list,tier)=>nodes.forEach((e,j)=>{const F=list[j];if(!F)return;const [x,dep,H,Wd]=F,by=surf(x,t,a)+dep;
    e.setAttribute('cx',f1(x));e.setAttribute('cy',f1(by));e.setAttribute('rx',f1(Wd*4.2*(1+.3*L)));e.setAttribute('ry',f1(Wd*1.1));
    e.style.opacity=(appear*(.7+.15*Math.sin(t*6+j))*(1-.35*L)).toFixed(3);});
   glow(el.querySelectorAll('.fl-glows:not(.n) .fl-glow'),FL.mid,1);glow(el.querySelectorAll('.fl-glows.n .fl-glow'),FL.near,2);
   // 불티: 위로 솟지 않고, 꽃잎처럼 흔들리며 천천히 내려앉는다
   el.querySelectorAll('.fl-petals ellipse').forEach((e,i)=>{
    const per=7+(i%5)*1.3,ph=((t+i*1.9)/per)%1,cyc=Math.floor((t+i*1.9)/per);
    const x0=150+((cyc*157+i*263)%500),x=x0+Math.sin(ph*7+i)*12+ph*18,y=40+ph*(SEA-30)+Math.sin(ph*11+i)*3;
    const tw=.5+.5*Math.sin(t*5+i*2.3);
    e.setAttribute('cx',f1(x));e.setAttribute('cy',f1(y));e.setAttribute('rx',f1(1.1+tw*.6));e.setAttribute('ry',f1(.55));
    e.setAttribute('transform','rotate('+f1(Math.sin(t*2+i)*50)+' '+f1(x)+' '+f1(y)+')');
    e.style.opacity=(appear*(ph<.1?ph/.1:ph>.85?(1-ph)/.15:1)*(.35+.5*tw)).toFixed(3);
   });
   // 물마루를 따라 번지는 주황 빛
   let cr='';for(let x=-20;x<=820;x+=10)cr+=(cr?' L':'M')+x+','+f1(surf(x,t,a));
   const crest=el.querySelector('.fl-crest');crest.setAttribute('d',cr);crest.style.strokeDashoffset=f1(-t*18);
  }
 };

 /* ───────── 21-03 · 묵빛 호수 ─────────
    「물이 검다. 물속에도 검은 것들이 떠 있다. 배가 들어서자 그것들이 배를 향해 쏠린다.」
    · 물 자체가 검은 것들이다. 먹처럼 검은 물이 살아 있는 것처럼 꿈틀거린다.
      수면 곳곳이 혹처럼 부풀었다 가라앉으며 기어가고, 물속엔 근육결 같은 희미한 윤이 물결치며 꿈틀댄다.
    · 하늘: 먹을 엷게 푼 듯한 잿빛 밤. 수평선엔 먹으로 그은 듯한 먼 산 능선이 겹겹이 흐리다.
    · 배가 들어서면: 꿈틀거림이 배 쪽으로 쏠린다. 부푼 혹들이 배를 향해 기어와 뱃전 둘레에 모여 솟고,
      물속의 결도 배를 향해 흘러든다. 다 모인 뒤엔 배 밑에서 숨 쉬듯 부풀었다 가라앉는다. */
 THEMES[3]={
  skyTop:'#05070a',skyMid:'#0d1319',skyHorizon:'#252f39',
  moon:'#b9c5cd',
  seaTop:'#0b0f13',seaMid:'#05070a',seaBottom:'#010203',
  crest:'#8e9cab',swell:'#3a4652',hatch:'#c8d4dc',
  boat:'#040506',rim:'#9fadb6',
  lamp:'#ffbf47',lampCore:'#ffe39a',
  bob:.72,drift:.7
 };
 // 수면의 혹: [처음 x, 배 기준 모일 자리, 너비, 높이, 쏠리기 시작(초)]
 const MK_BUMP=[[150,-96,30,5,1.0],[250,-58,22,4,1.8],[330,-128,26,3.5,2.6],[520,62,28,5,1.3],[610,104,24,4,2.1],[690,36,32,4.5,2.9],[430,-24,18,3,3.4],[90,138,26,3.5,3.8]];
 // 물속 결: [처음 x, 깊이 0~1, 길이, 배 기준 모일 자리, 늦음]
 const MK_FIB=[];
 for(let i=0;i<26;i++){const r=(n)=>{const v=Math.sin(i*12.9898+n*78.233)*43758.5453;return v-Math.floor(v);};
  MK_FIB.push([100+r(1)*600,r(2),26+r(3)*46,(r(4)-.5)*240,.8+r(5)*3.6]);}
 const sm=k=>{k=Math.min(1,Math.max(0,k));return k*k*(3-2*k);};
 function bumpAt(i,t,bx){const B=MK_BUMP[i],e=sm((t-B[4])/4.2);
  const c=B[0]+(bx+B[1]-B[0])*e+Math.sin(t*.55+i*1.7)*(10+14*(1-e));    // 기어가듯 흔들리며 다가옴
  const h=B[3]*(1+.6*e)*(.55+.45*Math.sin(t*(1.4+i*.13)+i*2.1));          // 숨 쉬듯 부풀었다 가라앉음
  return [c,B[2]*(1+.25*Math.sin(t*.9+i)),h,e];}
 function blackTop(x,t,a,surf,bx){
  let y=surf(x,t,a)-.6;
  for(let i=0;i<MK_BUMP.length;i++){const [c,w,h]=bumpAt(i,t,bx),u=(x-c)/w;y-=h*Math.exp(-u*u);}
  // 표면 전체의 잔 꿈틀거림(서로 다른 방향으로 기어가는 두 물결)
  return y+Math.sin(x*.07-t*1.6)*.7+Math.sin(x*.045+t*1.1+1.3)*.6;
 }
 LAYERS[3]={
  sky(th){
   // 먼 산 능선 세 겹(먹을 엷게 그은 듯) · 엷은 먹구름
   const ridge=(base,amp,seed,step)=>{let d='M-20,'+(base+20);for(let x=-20;x<=820;x+=step){const y=base-Math.abs(Math.sin(x*.011+seed))*amp-Math.sin(x*.027+seed*2)*amp*.35-Math.sin(x*.063+seed)*amp*.12;d+=' L'+x+','+f1(y);}return d+' L820,'+(base+20)+'Z';};
   return '<defs>'+
     '<linearGradient id="mkR1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#323d48" stop-opacity=".45"/><stop offset="1" stop-color="#3a4652" stop-opacity="0"/></linearGradient>'+
     '<linearGradient id="mkR2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#222b34" stop-opacity=".8"/><stop offset="1" stop-color="#222b34" stop-opacity=".1"/></linearGradient>'+
     '<linearGradient id="mkR3" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#11171d" stop-opacity=".95"/><stop offset="1" stop-color="#11171d" stop-opacity=".35"/></linearGradient>'+
     '<radialGradient id="mkCloud"><stop stop-color="#53606c" stop-opacity=".22"/><stop offset=".6" stop-color="#3a4550" stop-opacity=".08"/><stop offset="1" stop-color="#2a3440" stop-opacity="0"/></radialGradient>'+
    '</defs>'+
    '<ellipse cx="260" cy="44" rx="190" ry="10" fill="url(#mkCloud)"/><ellipse cx="560" cy="66" rx="220" ry="9" fill="url(#mkCloud)"/><ellipse cx="380" cy="88" rx="160" ry="6" fill="url(#mkCloud)"/>'+
    '<path d="'+ridge(108,26,1.3,10)+'" fill="url(#mkR1)"/>'+
    '<path d="'+ridge(116,20,4.1,8)+'" fill="url(#mkR2)"/>'+
    '<path d="'+ridge(124,12,2.2,6)+'" fill="url(#mkR3)"/>';
  },
  under(th){
   let f='';for(let i=0;i<MK_FIB.length;i++)f+='<path data-i="'+i+'"/>';
   let hl='';for(let i=0;i<MK_BUMP.length;i++)hl+='<ellipse data-i="'+i+'"/>';
   return '<defs>'+
     '<linearGradient id="mkWater" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0d1217"/><stop offset=".25" stop-color="#06080b"/><stop offset="1" stop-color="#010203"/></linearGradient>'+
     '<radialGradient id="mkBumpHi" cx=".5" cy=".35" r=".6"><stop stop-color="#9fb0c0" stop-opacity=".32"/><stop offset=".5" stop-color="#6a7a8a" stop-opacity=".1"/><stop offset="1" stop-color="#4a5866" stop-opacity="0"/></radialGradient>'+
     '<radialGradient id="mkDeep"><stop stop-color="#000" stop-opacity=".8"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'+
    '</defs>'+
    '<path class="mk-water" fill="url(#mkWater)"/>'+
    '<g class="mk-moonref"><path/><path/><path/><path/><path/><path/></g>'+
    '<g class="mk-fibs">'+f+'</g>'+
    '<g class="mk-hump">'+hl+'</g>'+
    '<ellipse class="mk-pit" fill="url(#mkDeep)"/>'+
    '<path class="mk-skin"/><path class="mk-skin b"/><g class="mk-sheen">'+'<path/>'.repeat(8)+'</g>';   // 수면 윤도 배 뒤에 그려 뱃전을 가로지르지 않게
  },
  paint(el,c){
   const {t,a,surf,SEA,x:bx}=c;
   const appear=Math.min(1,Math.max(0,(t-.2)/2));
   // 검은 물 몸통: 혹이 솟고 기어가는 수면 + 그 아래 전부
   let top='';const pts=[];
   for(let x=-20;x<=820;x+=8){const y=blackTop(x,t,a,surf,bx);pts.push([x,y]);top+=(top?' L':'M')+x+','+f1(y);}
   el.querySelector('.mk-water').setAttribute('d',top+' L820,200 L-20,200 Z');
   // 수면 윤: 혹의 등을 따라 번들거리는 두 줄(물이 살아 있는 것처럼 빛이 미끄러짐)
   el.querySelectorAll('.mk-skin').forEach((p,k)=>{p.setAttribute('d',k?pts.map((q,j)=>(j?'L':'M')+q[0]+','+f1(q[1]+3.5)).join(' '):top);p.style.strokeDashoffset=f1((k?1:-1)*t*(k?9:14));});
   // 혹 위 반사광
   el.querySelectorAll('.mk-hump ellipse').forEach(e=>{const i=+e.dataset.i,[cx,w,h,g]=bumpAt(i,t,bx),y=blackTop(cx,t,a,surf,bx);
    e.setAttribute('cx',f1(cx));e.setAttribute('cy',f1(y+h*.6+1.5));e.setAttribute('rx',f1(w*.9));e.setAttribute('ry',f1(2+h*.9));e.setAttribute('fill','url(#mkBumpHi)');
    e.style.opacity=(appear*Math.min(1,h/5)).toFixed(3);});
   // 물속 결: 근육결처럼 물결치며 기어가는 희미한 윤. 배가 들어서면 배 쪽으로 쏠림
   el.querySelectorAll('.mk-fibs path').forEach(p=>{
    const i=+p.dataset.i,[x0,dep,len,ox,dl]=MK_FIB[i],e=sm((t-dl)/(3+dep*3));
    const cx=x0+(bx+ox-x0)*e+Math.sin(t*.4+i)*8,cy=SEA+10+dep*52+Math.sin(t*.6+i*1.3)*2.5-(1-dep)*e*4;
    const dir=e>.02&&e<.98?Math.sign(bx+ox-x0):Math.sin(i)>0?1:-1,sp=1.4+dep;
    let d='';for(let s=0;s<=8;s++){const u=s/8,xx=cx+(u-.5)*len*(1-.25*Math.abs(Math.sin(t*.8+i))),amp=(1.6+2.4*(1-dep))*Math.sin(Math.PI*u);
     const yy=cy+Math.sin(u*3.4-t*sp*dir*1.5+i)*amp*.8+Math.sin(u*1.7+t*.7+i)*amp*.4;d+=(s?' L':'M')+f1(xx)+','+f1(yy);}
    p.setAttribute('d',d);
    p.style.strokeWidth=(2.2+3.6*(1-dep)).toFixed(2);
    p.style.opacity=(appear*(.035+.085*(1-dep))*(.55+.45*Math.sin(t*1.3+i*2.1))).toFixed(3);
   });
   // 배 밑: 검은 것이 가장 짙게 모여 있는 자리(숨 쉬듯 넓어졌다 좁아짐)
   const g=sm((t-1.5)/5),pit=el.querySelector('.mk-pit');
   pit.setAttribute('cx',f1(bx+4));pit.setAttribute('cy',f1(SEA+22));pit.setAttribute('rx',f1(90*g*(1+.12*Math.sin(t*1.2))));pit.setAttribute('ry',f1(18*g*(1+.15*Math.sin(t*1.2+.5))));
   pit.style.opacity=(appear*g*.9).toFixed(3);
   // 달빛이 검은 수면에 길게 비침(끊긴 은빛 조각)
   el.querySelectorAll('.mk-moonref path').forEach((p,i)=>{
    const x=640+Math.sin(t*.35+i*1.3)*10-i*6,y=blackTop(x,t,a,surf,bx)+5+i*8,w=(46-i*5)*(.8+.2*Math.sin(t*1.1+i*2));
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' Q'+f1(x)+','+f1(y-1.6)+' '+f1(x+w)+','+f1(y)+' Q'+f1(x)+','+f1(y+1.4)+' '+f1(x-w)+','+f1(y)+'Z');
    p.style.opacity=((.16-i*.02)*(.7+.3*Math.sin(t*1.7+i))).toFixed(3);
   });
   // 끈적한 광택: 짧은 은빛 결이 혹의 등을 타고 미끄러짐
   el.querySelectorAll('.mk-sheen path').forEach((p,i)=>{
    const per=5+i%4,ph=((t+i*1.37)/per)%1,cyc=Math.floor((t+i*1.37)/per),x=120+((cyc*211+i*157)%560)+ph*26,w=7+(i%3)*5;
    let d='';for(let s=0;s<=4;s++){const xx=x-w+s*w/2;d+=(s?' L':'M')+f1(xx)+','+f1(blackTop(xx,t,a,surf,bx)+.6);}
    p.setAttribute('d',d);p.style.opacity=(Math.sin(Math.PI*ph)*.3).toFixed(3);
   });
  }
 };

 /* ───────── 21-04 · 우윳빛 호수 ─────────
    「물이 온통 우윳빛이다. 앞쪽에 흰 모래톱이 길게 누워 있다. 갈매기들이 그 위에 앉아 있다. 물들이 모래톱 가장자리에 닿지 않고 비켜 간다.」
    구체적인 것만 그린다: 우윳빛 물 · 흰 모래톱 · 앉아 있는 갈매기들 · 모래톱을 비켜 흐르는 물.
    · 물: 불투명하고 걸쭉한 우유색. 너울이 둔하고, 수면에 얇은 막 같은 주름과 크림빛 광택이 번진다.
    · 모래톱: 배 앞(화면 앞쪽)에 길게 누운 흰 모래 띠. 낮은 둔덕과 바람 물결 자국, 모래 알갱이 결, 조개껍데기·작은 돌.
    · 갈매기: 모래톱 위에 앉아 고개를 돌리고, 깃을 고르고, 가끔 날개를 털썩 편다.
    · 비켜 가는 물: 모래톱 둘레에 물이 닿지 않은 마른 틈이 있고, 흐르는 물결이 가장자리 앞에서 휘어 비켜 간다. */
 THEMES[4]={
  skyTop:'#a6a398',skyMid:'#cbc7b9',skyHorizon:'#ebe6d6',
  moon:'#fffbe8',
  seaTop:'#f6f2e5',seaMid:'#e4ddc7',seaBottom:'#c7bfa6',
  crest:'#ffffff',swell:'#b8ae94',hatch:'#8c836c',
  boat:'#15120e',rim:'#4c463c',
  lamp:'#ffb347',lampCore:'#ffe7a8',
  bob:.8,drift:.8
 };
 const SB={x0:226,x1:742,base:174,h:10.5};           // 모래톱(배 앞, 화면 앞쪽)
 const sbTaper=x=>{const u=(x-SB.x0)/(SB.x1-SB.x0);return u<=0||u>=1?0:Math.pow(Math.sin(Math.PI*u),.55)*(u<.5?1:.92);};
 const sbTop=x=>SB.base-SB.h*sbTaper(x)*(1+.22*Math.sin(x*.031+.6)+.12*Math.sin(x*.083+2.1)+.06*Math.sin(x*.21));
 const sbBot=x=>SB.base+2.6*sbTaper(x);
 function sbPath(off){
  let top='',bot='';
  for(let x=SB.x0-off*3;x<=SB.x1+off*3;x+=4){const k=sbTaper(Math.min(SB.x1-.1,Math.max(SB.x0+.1,x)));top+=(top?' L':'M')+x+','+f1(sbTop(x)-off*(.6+k*.4));}
  for(let x=SB.x1+off*3;x>=SB.x0-off*3;x-=4)bot+=' L'+x+','+f1(sbBot(x)+off*.55);
  return top+bot+'Z';
 }
 // 갈매기(오른쪽을 봄, 원점 = 발 밑). 몸 길이 약 15
 const GULL_BODY=
  '<ellipse class="gl-sh" cx="-1" cy=".6" rx="8.5" ry="1.4" fill="#8a826c" opacity=".35"/>'+
  '<path d="M-9.5,-4.6 L-13.2,-6.2 L-12.4,-4.2 L-13.6,-3.4 L-9.2,-3.2 Z" fill="#1a1a1c"/>'+                  // 검은 꼬리깃(날개 끝)
  '<path d="M-10,-3.6 C-9,-8.6 -2,-10.2 4,-8.6 C7.6,-7.6 8.6,-4.6 7.2,-2.4 C5,-.2 -3.4,.2 -7.6,-1.2 C-9.2,-1.8 -10.2,-2.6 -10,-3.6 Z" fill="url(#glBody)"/>'+
  '<path d="M-10.4,-4.2 C-8,-7.4 -2,-8.8 3.4,-8.2 C2,-6.4 -2.6,-5 -7,-4.6 C-8.4,-4.4 -9.6,-4.2 -10.4,-4.2 Z" fill="url(#glWing)"/>'+          // 회색 날개 덮깃
  '<path d="M-10.4,-4.2 C-9.6,-4.3 -8.8,-4.4 -8,-4.5" stroke="#111" stroke-width="1.6" stroke-linecap="round"/>'+
  '<circle cx="-9.3" cy="-4.9" r=".45" fill="#f4f2ea"/>'+                                                    // 날개 끝 흰 점
  '<path d="M-6.8,-5.6 C-3.6,-6.8 .4,-7.2 2.6,-6.8" fill="none" stroke="#7d8189" stroke-width=".35" opacity=".7"/>'+
  '<g class="gl-h"><path d="M3.4,-8.4 C3.2,-11.6 5.4,-13.4 7.6,-13 C9.6,-12.6 10.6,-11 10.2,-9.4 C9.8,-8 8.4,-7.2 6.6,-7 C5,-6.8 3.6,-7.2 3.4,-8.4 Z" fill="url(#glBody)"/>'+
   '<path d="M9.8,-10.6 L13.6,-10.2 L13.9,-9.6 L12.8,-9.4 L9.9,-9.4 Z" fill="#f2c23a"/><circle cx="12.6" cy="-9.55" r=".42" fill="#d0402c"/>'+
   '<circle cx="8.3" cy="-11.3" r=".62" fill="#1a1612"/><circle cx="8.45" cy="-11.45" r=".18" fill="#fff"/></g>'+
  '<g class="gl-wing" opacity="0"><path d="M-2,-7.5 C-6,-14 -12,-17 -18,-16 C-13,-13 -9,-10 -5,-7.2 Z" fill="url(#glWing)"/><path d="M-18,-16 L-15,-14.6 L-16.2,-16.6 Z" fill="#111"/>'+
   '<path d="M3,-7.6 C6,-14 11,-17.4 16,-17 C12,-13.6 8.4,-10.4 5,-7.4 Z" fill="url(#glWing)"/><path d="M16,-17 L13.2,-15.4 L14.4,-17.4 Z" fill="#111"/></g>';
 // 갈매기 자리: [x, 크기, 방향(1 오른쪽/-1 왼쪽), 버릇 0앉음 1깃고르기 2날개털기]
 const GULLS=[[268,.82,1,0],[312,.95,-1,1],[356,1,1,0],[401,.9,1,2],[447,1.05,-1,0],[489,.92,1,1],[536,1,-1,0],[578,.88,1,0],[624,.96,-1,2],[668,.84,1,1],[706,.78,-1,0]];
 LAYERS[4]={
  sky(th){
   const N=window.FxNoise;
   return '<defs>'+
     '<radialGradient id="mlSun"><stop stop-color="#fffef6" stop-opacity=".95"/><stop offset=".2" stop-color="#fffbe8" stop-opacity=".55"/><stop offset=".55" stop-color="#f6efd8" stop-opacity=".16"/><stop offset="1" stop-color="#efe6cc" stop-opacity="0"/></radialGradient>'+
     '<radialGradient id="mlCloud"><stop stop-color="#f8f4e8" stop-opacity=".55"/><stop offset=".6" stop-color="#ece6d4" stop-opacity=".18"/><stop offset="1" stop-color="#e2dcc8" stop-opacity="0"/></radialGradient>'+
     '<linearGradient id="mlFog" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f2eee2" stop-opacity="0"/><stop offset=".7" stop-color="#f4f0e4" stop-opacity=".7"/><stop offset="1" stop-color="#f6f2e6" stop-opacity=".95"/></linearGradient>'+
     (N?N.pattern('mlHaze','ml-haze',{size:256,cell:96,oct:4,rgb:[255,252,240],lo:.4,hi:.95,stretch:[3,1],seed:41},640,120):'')+
    '</defs>'+
    '<circle cx="600" cy="46" r="120" fill="url(#mlSun)"/><circle cx="600" cy="46" r="11" fill="#fffef8" opacity=".85"/>'+
    '<ellipse cx="250" cy="38" rx="200" ry="12" fill="url(#mlCloud)"/><ellipse cx="470" cy="70" rx="240" ry="10" fill="url(#mlCloud)"/><ellipse cx="180" cy="92" rx="160" ry="7" fill="url(#mlCloud)"/>'+
    (N?'<rect class="ml-haze" x="-40" y="-10" width="900" height="140" fill="url(#mlHaze)" opacity=".32"/>':'')+
    '<rect x="0" y="96" width="800" height="40" fill="url(#mlFog)"/>';
  },
  under(th){
   const N=window.FxNoise;let fl='';for(let i=0;i<10;i++)fl+='<path data-i="'+i+'"/>';
   let wr='';for(let i=0;i<7;i++)wr+='<path data-i="'+i+'"/>';
   return '<defs>'+
     (N?N.pattern('mlMilk','ml-milk',{size:256,cell:40,oct:3,rgb:[176,164,132],lo:.5,hi:.95,stretch:[2.4,1],seed:23},300,90):'')+
     '<linearGradient id="mlSheen" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffffff" stop-opacity=".75"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>'+
    '</defs>'+
    (N?'<rect y="125" width="800" height="80" fill="url(#mlMilk)" opacity=".35" clip-path="url(#lfxBelow)"/>':'')+
    '<g class="ml-sheen"><path/><path/><path/></g>'+
    '<g class="ml-wrinkle">'+wr+'</g>'+
    '<g class="ml-flow">'+fl+'</g>';
  },
  surface(th){
   const N=window.FxNoise;
   let rip='';for(let k=0;k<5;k++){let d='';for(let x=SB.x0+40+k*7;x<SB.x1-40;x+=6){const u=x+k*13;d+=(d?' L':'M')+x+','+f1(sbTop(x)+1.6+k*1.05+Math.sin(u*.18)*.6);}rip+='<path d="'+d+'"/>';}
   let bits='';const R=(n)=>{const v=Math.sin(n*91.7)*43758.5;return v-Math.floor(v);};
   for(let i=0;i<34;i++){const x=SB.x0+30+R(i)*(SB.x1-SB.x0-60),y=sbTop(x)+1.4+R(i+50)*(sbBot(x)-sbTop(x)-2);
    bits+=R(i+9)<.35?'<path d="M'+f1(x-1.2)+','+f1(y)+' q1.2,-1.6 2.4,0 z" fill="#f2e6d8" stroke="#b9a68c" stroke-width=".25"/>':'<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="'+f1(.4+R(i+3)*.6)+'" ry="'+f1(.3+R(i+4)*.3)+'" fill="'+(R(i+7)<.5?'#a99f88':'#c9bfa6')+'"/>';}
   let gl='';GULLS.forEach((g,i)=>{gl+='<g class="gl" data-i="'+i+'"><g class="gl-s">'+GULL_BODY+'</g></g>';});
   return '<defs>'+
     '<linearGradient id="sbSand" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffdf5"/><stop offset=".45" stop-color="#f6f0e0"/><stop offset=".8" stop-color="#e2d8c0"/><stop offset="1" stop-color="#cdbfa2"/></linearGradient>'+
     '<linearGradient id="sbGap" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8f8670" stop-opacity=".0"/><stop offset=".5" stop-color="#8f8670" stop-opacity=".55"/><stop offset="1" stop-color="#8f8670" stop-opacity=".1"/></linearGradient>'+
     '<linearGradient id="glBody" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffffff"/><stop offset=".7" stop-color="#eeeee8"/><stop offset="1" stop-color="#c9c8c0"/></linearGradient>'+
     '<linearGradient id="glWing" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a8adb6"/><stop offset="1" stop-color="#8a909a"/></linearGradient>'+
     (N?N.pattern('sbGrain','sb-grain',{size:128,cell:6,oct:2,rgb:[150,136,104],lo:.55,hi:.9,seed:5},64,64):'')+
    '</defs>'+
    '<path class="sb-gap" d="'+sbPath(4.5)+'" fill="url(#sbGap)"/>'+          // 물이 닿지 않은 마른 틈(그늘)
    '<path class="sb-edge" d="'+sbPath(6.5)+'" fill="none"/>'+                 // 비켜 간 물의 가장자리(밝은 테)
    '<path d="'+sbPath(0)+'" fill="url(#sbSand)"/>'+
    (N?'<path d="'+sbPath(0)+'" fill="url(#sbGrain)" opacity=".22"/>':'')+
    '<g class="sb-rip">'+rip+'</g>'+bits+
    '<path class="sb-lip" d="'+(()=>{let d='';for(let x=SB.x0+6;x<=SB.x1-6;x+=4)d+=(d?' L':'M')+x+','+f1(sbTop(x)+.4);return d;})()+'"/>'+
    '<g class="gls">'+gl+'</g>';
  },
  paint(el,c){
   const {t,a,surf,SEA}=c;
   // 우유 막 광택: 수면 바로 아래 넓은 크림빛 띠가 느리게 번들거림
   el.querySelectorAll('.ml-sheen path').forEach((p,i)=>{
    let d='',e='';for(let x=-20;x<=820;x+=20){const y=surf(x,t,a)+2+i*7+Math.sin(x*.012+t*(.3+i*.1)+i)*2;d+=(d?' L':'M')+x+','+f1(y);e=' L'+x+','+f1(y+3+i)+e;}
    p.setAttribute('d',d+e+'Z');p.style.opacity=((.3-i*.07)*(.75+.25*Math.sin(t*.7+i*2))).toFixed(3);
   });
   // 얇은 막 주름: 둔하게 접혔다 펴지는 짧은 주름
   el.querySelectorAll('.ml-wrinkle path').forEach((p,i)=>{
    const per=6+i,ph=((t+i*1.7)/per)%1,cyc=Math.floor((t+i*1.7)/per),x=140+((cyc*173+i*233)%520),y=surf(x,t,a)+5+(i%3)*5,w=10+(i%4)*5;
    let d='';for(let s=0;s<=6;s++){const xx=x-w+s*w/3;d+=(s?' L':'M')+f1(xx)+','+f1(y+Math.sin(s*1.9+t*.8+i)*.9);}
    p.setAttribute('d',d);p.style.opacity=(Math.sin(Math.PI*ph)*.35).toFixed(3);
   });
   // 비켜 흐르는 물결: 왼쪽에서 오른쪽으로 흐르다 모래톱 앞에서 위·아래로 휘어 비켜 감(가장자리에 닿지 않음)
   el.querySelectorAll('.ml-flow path').forEach((p,i)=>{
    const lane=i<5?i:i-5,above=i<5,y0=above?SB.base-15-lane*3.6:SB.base+7+lane*4.2;
    let d='';
    for(let x=150;x<=780;x+=6){
     const k=sbTaper(x),push=above?-(SB.h*k*1.05+5*k)*(1-lane*.12):(4.6*k+3*k)*(1-lane*.1);
     const y=y0+push+Math.sin(x*.05-t*1.1+i)*.7;d+=(x>150?' L':'M')+x+','+f1(y);
    }
    p.setAttribute('d',d);p.style.strokeDashoffset=f1(-t*(10+lane*2));
    p.style.opacity=((above?.5:.42)-lane*.06).toFixed(3);
   });
   // 비켜 간 물 가장자리: 아주 조금씩 숨 쉬듯 떨어졌다 다가옴(닿지는 않음)
   const edge=el.querySelector('.sb-edge');edge.style.opacity=(.55+.2*Math.sin(t*1.3)).toFixed(3);
   // 갈매기
   el.querySelectorAll('.gl').forEach(g=>{
    const i=+g.dataset.i,[x,s,dir,hab]=GULLS[i],y=sbTop(x)+.6;
    const br=Math.sin(t*2.2+i)*.12;
    g.setAttribute('transform','translate('+x+' '+f1(y)+') scale('+f1(s*dir*.9)+' '+f1(s*.9)+')');
    const S=g.firstChild;S.setAttribute('transform','translate(0 '+f1(br)+')');
    const h=S.querySelector('.gl-h'),w=S.querySelector('.gl-wing');
    // 고개: 이따금 두리번거림 · 깃 고르기(고개를 숙여 등에 댐)
    const look=Math.sin(t*.45+i*2.3),turn=look>.82?-1:1;
    let rot=Math.sin(t*1.1+i)*4,ty=0,tx=0;
    if(hab===1){const pc=((t+i)%7)/7;if(pc>.68&&pc<.9){const q=Math.sin(Math.PI*(pc-.68)/.22);rot=-110*q;tx=-4*q;ty=3*q;}}
    h.setAttribute('transform','translate('+f1(tx)+' '+f1(ty)+') rotate('+f1(rot)+' 5 -7.6)'+(turn<0?' translate(13.4 0) scale(-1 1)':''));
    // 날개 털기: 몇 초에 한 번 날개를 위로 펼쳤다 접음
    let wo=0;if(hab===2){const pc=((t+i*1.3)%9)/9;if(pc>.8&&pc<.92)wo=Math.sin(Math.PI*(pc-.8)/.12);}
    w.setAttribute('opacity',f1(wo));w.setAttribute('transform','translate(0 '+f1(2*(1-wo))+') scale(1 '+f1(.3+.7*wo)+')');
   });
  }
 };

 // 붉은 호수 전용 색(위 공통 CSS가 푸른 톤으로 고정한 부분만 덮는다)
 const css=
  '.lakefx[data-lake="1"]{background:#0c0407;border-color:#6b3a40;box-shadow:inset 0 0 65px #0a0204,0 8px 30px #0008}'+
  '.lakefx[data-lake="1"] .lfx-horizon{stroke:#e0858a;stroke-opacity:.22}'+
  '.lakefx[data-lake="1"] .lfx-mist rect{fill:#e3a0a0;opacity:.07}'+
  '.lakefx[data-lake="1"] .lfx-corner{background:linear-gradient(90deg,#120408b8,transparent 22%,transparent 78%,#120408b8),linear-gradient(0deg,#0c0306dd,transparent 26%,transparent 76%,#10050aaa)}'+
  '.lakefx[data-lake="1"] .lfx-vignette{box-shadow:inset 0 0 70px 16px #0d0306}'+
  '.lakefx[data-lake="1"] .lfx-grain{background:repeating-linear-gradient(0deg,transparent 0 2px,#ffd8d00b 3px 4px)}'+
  '.lakefx[data-lake="1"] .lfx-top{color:#efc8c4}'+
  '.lakefx .rl-shadow{fill:#12030a;opacity:.55}'+
  '.lakefx .rl-scales{fill:none;stroke:#ff9c96;stroke-width:.8;stroke-opacity:.46;stroke-linecap:round}'+
  '.lakefx .rl-scales[data-r="0"],.lakefx .rl-scales[data-r="4"]{stroke-opacity:.2}'+
  '.lakefx .rl-ridge{fill:none;stroke:#2c040b;stroke-width:3.2;stroke-opacity:.7;stroke-linejoin:round}'+
  '.lakefx .rl-belly{fill:none;stroke:#ffb0a4;stroke-width:.9;stroke-opacity:.22}'+
  '.lakefx .rl-fins{stroke:#f07a7c;stroke-width:.7;stroke-opacity:.45;stroke-linejoin:round}'+
  '.lakefx .rl-fin-rays{fill:none;stroke:#ff9c94;stroke-width:.5;stroke-opacity:.35;stroke-linecap:round}'+
  '.lakefx .rl-glints ellipse{mix-blend-mode:screen}'+
  '.lakefx .rl-caustic path{fill:#ff7a78;mix-blend-mode:screen}'+
  '.lakefx .rl-glim ellipse{mix-blend-mode:screen}'+
  '.lakefx .rl-swell{fill:none;stroke:#f1a39c;stroke-width:1.1;stroke-linecap:round}'+
  '.lakefx .rl-bubbles circle{fill:#ffd8cc;fill-opacity:.25;stroke:#ffd0c4;stroke-width:.4}'+
  '.lakefx .rl-pops ellipse{fill:none;stroke:#ffc4b8;stroke-width:.7}'+
  '.lakefx[data-lake="2"]{background:#0e0605;border-color:#7a4a34;box-shadow:inset 0 0 65px #0c0402,0 8px 30px #0008}'+
  '.lakefx[data-lake="2"] .lfx-horizon{stroke:#ffb080;stroke-opacity:.24}'+
  '.lakefx[data-lake="2"] .lfx-mist rect{fill:#ffc8a0;opacity:.05}'+
  '.lakefx[data-lake="2"] .lfx-corner{background:linear-gradient(90deg,#140806b8,transparent 22%,transparent 78%,#140806b8),linear-gradient(0deg,#100503dd,transparent 26%,transparent 76%,#120806aa)}'+
  '.lakefx[data-lake="2"] .lfx-vignette{box-shadow:inset 0 0 70px 16px #100503}'+
  '.lakefx[data-lake="2"] .lfx-grain{background:repeating-linear-gradient(0deg,transparent 0 2px,#ffe0c80b 3px 4px)}'+
  '.lakefx[data-lake="2"] .lfx-top{color:#ffd8bc}'+
  '.lakefx .fl-o{fill:url(#flO)}.lakefx .fl-m{fill:url(#flM)}.lakefx .fl-c{fill:url(#flC)}.lakefx .fl-w{fill:#ffa860;opacity:.7}.lakefx .fl-base{fill:none;stroke:#dff2ff;stroke-width:.6;stroke-opacity:.22}'+
  
  
  '.lakefx .fl-petals ellipse{fill:#ffe6c8}'+
  '.lakefx[data-lake="3"]{background:#06080b;border-color:#3e4954;box-shadow:inset 0 0 65px #020305,0 8px 30px #0008}'+
  '.lakefx[data-lake="3"] .lfx-horizon{stroke:#9aa8b4;stroke-opacity:.14}'+
  '.lakefx[data-lake="3"] .lfx-mist rect{fill:#aab6c0;opacity:.05}'+
  '.lakefx[data-lake="3"] .lfx-corner{background:linear-gradient(90deg,#05070ac0,transparent 22%,transparent 78%,#05070ac0),linear-gradient(0deg,#020304e0,transparent 26%,transparent 76%,#05070aaa)}'+
  '.lakefx[data-lake="3"] .lfx-vignette{box-shadow:inset 0 0 72px 18px #030406}'+
  '.lakefx[data-lake="3"] .lfx-top{color:#c4ced6}'+
  '.lakefx .mk-moonref path{fill:#d8e2e8}'+
  '.lakefx[data-lake="4"]{background:#d9d4c4;border-color:#a9a08a;box-shadow:inset 0 0 50px #8a826e55,0 8px 30px #0006}'+
  '.lakefx[data-lake="4"] .lfx-horizon{stroke:#8a8270;stroke-opacity:.25}'+
  '.lakefx[data-lake="4"] .lfx-mist rect{fill:#ffffff;opacity:.35}'+
  '.lakefx[data-lake="4"] .lfx-corner{background:linear-gradient(90deg,#9a927e66,transparent 20%,transparent 80%,#9a927e66),linear-gradient(0deg,#8a826e55,transparent 24%,transparent 80%,#8a826e33)}'+
  '.lakefx[data-lake="4"] .lfx-vignette{box-shadow:inset 0 0 60px 10px #7a72604d}'+
  '.lakefx[data-lake="4"] .lfx-grain{opacity:.12;background:repeating-linear-gradient(0deg,transparent 0 2px,#5a52400d 3px 4px)}'+
  '.lakefx[data-lake="4"] .lfx-top{color:#3e382d;text-shadow:0 1px 6px #fff8,0 0 2px #fff6}'+
  '.lakefx[data-lake="4"] .lfx-crest{stroke-opacity:.7}'+
  '.lakefx[data-lake="4"] .lfx-ripple{stroke:#a59b80}'+
  '.lakefx .ml-sheen path{fill:url(#mlSheen)}'+
  '.lakefx .ml-wrinkle path{fill:none;stroke:#a89e84;stroke-width:.6;stroke-linecap:round}'+
  '.lakefx .ml-flow path{fill:none;stroke:#ffffff;stroke-width:1.6;stroke-opacity:.75;stroke-linecap:round;stroke-dasharray:34 18 10 44}'+
  '.lakefx .ml-flow path[data-i="2"],.lakefx .ml-flow path[data-i="4"],.lakefx .ml-flow path[data-i="7"]{stroke:#b3a98e;stroke-width:.7}'+
  '.lakefx .sb-edge{stroke:#ffffff;stroke-width:1.4;stroke-linejoin:round}'+
  '.lakefx .sb-rip path{fill:none;stroke:#d9cdb2;stroke-width:.55;stroke-linecap:round}'+
  '.lakefx .sb-lip{fill:none;stroke:#ffffff;stroke-width:.9;stroke-opacity:.9;stroke-linecap:round}'+
  '.lakefx[data-lake="3"] .lfx-crest{opacity:0}'+
  '.lakefx[data-lake="3"] .lfx-far{stroke-opacity:.06!important}'+
  '.lakefx .mk-fibs path{fill:none;stroke:#8696a6;stroke-linecap:round;stroke-linejoin:round}'+
  '.lakefx .mk-skin{fill:none;stroke:#a8b8c6;stroke-width:1.1;stroke-opacity:.26;stroke-linecap:round;stroke-linejoin:round}'+
  '.lakefx .mk-skin.b{stroke-width:2.4;stroke-opacity:.05}'+
  '.lakefx .mk-sheen path{fill:none;stroke:#cfdae2;stroke-width:.8;stroke-linecap:round}'+
  '.lakefx .fl-crest{fill:none;stroke:#ffb070;stroke-width:1.6;stroke-opacity:.45;stroke-dasharray:3 26 9 44;stroke-linecap:round;mix-blend-mode:screen}';
 const st=document.createElement('style');st.id='lake-themes-v025';st.textContent=css;document.head.appendChild(st);

})();

/* Great Lake v0.2.5 · 호수별 진입 장면 테마 (21-05, 21-06, 21-08 ~ 21-10 · 21-07은 lake-themes-v025c.js)
   lake-themes-v025.js 와 같은 방식: GREAT_LAKE_FX.themes[id] / layers[id] = {sky, under, surface, paint}
   진입 묘사에서 구체적인 것만 그린다. 추상적인 느낌(냄새, 기분 등)은 따로 만들지 않는다. */
(function(){
 'use strict';
 const FX=window.GREAT_LAKE_FX;if(!FX||!FX.themes||!FX.layers)return;
 const THEMES=FX.themes,LAYERS=FX.layers,N=()=>window.FxNoise;
 const f1=n=>n.toFixed(1),f2=n=>n.toFixed(2),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=k=>{k=cl(k,0,1);return k*k*(3-2*k);};
 const R=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 const boatTf=c=>'translate('+f2(c.x)+' '+f2(c.y)+') rotate('+f2(c.roll)+') scale('+c.s+')';

 /* ───────── 21-05 · 안개 호수 ─────────
    「물이 하얗게 흐려졌다. 안개 속 멀리 배 그림자가 몇 척 떠 있다. 어느 배가 움직이는지 모르겠다.」
    · 물: 하얗게 흐린 물. 수면 위에 안개가 낮게 깔려 흐른다.
    · 안개: 결이 있는 안개가 여러 겹, 서로 다른 빠르기로 흘러 배 그림자를 가렸다 드러냈다 한다.
    · 배 그림자: 먼 곳에 크기·모양이 다른 배 네 척(큰 배, 돛배, 작은 배, 거룻배). 안개가 흐르는 탓에
      어느 배가 실제로 움직이는지 알 수 없다(실제로는 한두 척만 아주 느리게 움직임). */
 THEMES[5]={
  skyTop:'#4f5653',skyMid:'#848b87',skyHorizon:'#bfc5c1',moon:'#e8ece8',
  seaTop:'#d5dad6',seaMid:'#b2b9b4',seaBottom:'#7e8681',
  crest:'#f4f7f4',swell:'#99a19c',hatch:'#5a625d',boat:'#1b1f1d',rim:'#5d6561',
  lamp:'#ffc865',lampCore:'#fff0c4',bob:.85,drift:.75
 };
 const SHIP={
  big:'M-64,0 L58,0 Q66,-4 70,-12 L-60,-12 Q-64,-6 -64,0 Z M-34,-12 L-34,-21 L-8,-21 L-8,-27 L18,-27 L18,-21 L28,-21 L28,-12 Z M-2,-27 L0,-40 L7,-40 L8,-27 Z M-48,-12 L-48,-50 L-46,-50 L-46,-12 Z M44,-12 L44,-44 L46,-44 L46,-12 Z M-47,-46 L-30,-12 L-31,-12 L-47,-44 Z M-20,-21 L-20,-25 L-12,-25 L-12,-21 Z',
  sail:'M-38,0 L32,0 Q40,-3 42,-9 L-36,-9 Q-39,-4 -38,0 Z M-14,-9 L-14,-62 L-12,-62 L-12,-9 Z M14,-9 L14,-54 L16,-54 L16,-9 Z M-12,-58 Q2,-48 -11,-16 Z M-15,-56 Q-30,-40 -16,-14 Z M16,-50 Q30,-40 17,-15 Z M16,-52 L40,-12 L17,-12 Z',
  small:'M-17,0 L14,0 Q19,-3 20,-7 L-16,-7 Q-18,-3 -17,0 Z M-6,-7 L-6,-13 L5,-13 L5,-7 Z M0,-13 L0,-30 L1.4,-30 L1.4,-13 Z M1.4,-28 L12,-9 L1.4,-9 Z',
  barge:'M-50,0 L46,0 L50,-7 L-50,-7 Z M-30,-7 L-30,-15 L-6,-15 L-6,-7 Z M-34,-15 L-18,-21 L-2,-15 Z M30,-7 L30,-22 L31.5,-22 L31.5,-7 Z'
 };
 // [모양, x, 밑(수면)y, 크기, 짙기, 실제 움직임(단위/초 진폭)]
 const SHIPS=[['big',214,125,.66,.8,0],['sail',516,122,.6,.7,7],['small',578,128,.8,.75,0],['barge',680,126,.6,.6,0],['sail',150,120,.42,.45,0]];
 LAYERS[5]={
  sky(th){
   const n=N();
   let sh='';SHIPS.forEach((s,i)=>{sh+='<g class="fg-ship" data-i="'+i+'"><path d="'+SHIP[s[0]]+'" fill="url(#fgShip)"/></g>';});
   return '<defs>'+
     '<linearGradient id="fgFar" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#bfc5c1"/><stop offset="1" stop-color="#cfd4d0"/></linearGradient>'+
     '<linearGradient id="fgShip" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7d8581"/><stop offset=".6" stop-color="#5f6763"/><stop offset="1" stop-color="#6f7773"/></linearGradient>'+
     '<linearGradient id="fgFade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#000"/><stop offset=".3" stop-color="#fff"/><stop offset=".7" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>'+
     '<mask id="fgMask" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#fgFade)"/></mask>'+
     '<linearGradient id="fgBand" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d8ddd9" stop-opacity="0"/><stop offset=".5" stop-color="#e2e6e3" stop-opacity=".85"/><stop offset="1" stop-color="#d8ddd9" stop-opacity="0"/></linearGradient>'+
     (n?n.pattern('fgA','fog-a',{size:256,cell:110,oct:4,rgb:[226,231,228],lo:.3,hi:.88,stretch:[4,1],seed:11},800,150):'')+
     (n?n.pattern('fgB','fog-b',{size:256,cell:70,oct:4,rgb:[236,240,237],lo:.4,hi:.92,stretch:[3,1],seed:29},600,110):'')+
    '</defs>'+
    '<rect x="0" y="108" width="800" height="30" fill="url(#fgFar)"/>'+               // 먼 물(안개 밑)
    '<g class="fg-ships">'+sh+'</g>'+
    (n?'<g class="fg-l" data-k="0"><rect x="0" y="50" width="1600" height="110" fill="url(#fgA)" opacity=".55" mask="url(#fgMask)"/></g>':'')+
    '<rect x="0" y="108" width="800" height="26" fill="url(#fgBand)" opacity=".6"/>';
  },
  under(th){
   const n=N();
   return (n?'<g class="fg-l" data-k="1"><rect x="0" y="112" width="1200" height="90" fill="url(#fgB)" opacity=".6" mask="url(#fgMask)"/></g>':'')+
    '<g class="fg-wisps"><path/><path/><path/><path/></g>';
  },
  surface(th){
   const n=N();
   return (n?'<g class="fg-l" data-k="2"><rect x="0" y="100" width="1600" height="110" fill="url(#fgA)" opacity=".3" mask="url(#fgMask)"/></g>':'');
  },
  paint(el,c){
   const {t,a,surf}=c;
   // 안개 겹: 서로 다른 빠르기와 방향으로 흐름(배가 움직이는지 안개가 움직이는지 헷갈림)
   const SP=[[9,800],[-6,600],[14,800]];
   el.querySelectorAll('.fg-l').forEach(g=>{const k=+g.dataset.k,[v,w]=SP[k];let o=((t*v)%w+w)%w;g.setAttribute('transform','translate('+f1(-o)+' '+f1(Math.sin(t*.2+k)*2)+')');});
   // 배 그림자: 대부분 제자리, 한두 척만 아주 느리게. 안개 짙기에 따라 보였다 사라졌다
   el.querySelectorAll('.fg-ship').forEach(g=>{
    const i=+g.dataset.i,[kind,x,y,s,op,mv]=SHIPS[i];
    const dx=mv?Math.sin(t*.09+i)*mv*6:0,bob=Math.sin(t*.7+i*1.3)*.6;
    g.setAttribute('transform','translate('+f1(x+dx)+' '+f1(y+bob)+') scale('+s+') rotate('+f1(Math.sin(t*.5+i)*.8)+')');
    const fog=.55+.45*Math.sin(t*(.23+i*.05)+i*2.1);
    g.style.opacity=(op*(.45+.55*fog)*Math.min(1,t/2.5)).toFixed(3);
   });
   // 수면에 깔린 안개 자락
   el.querySelectorAll('.fg-wisps path').forEach((p,i)=>{
    const x0=((t*(6+i*2)+i*230)%1000)-200,w=160+i*40;let d='',e='';
    for(let s=0;s<=10;s++){const x=x0+s*w/10,y=surf(x,t,a)-2-Math.sin(Math.PI*s/10)*(6+i*2);d+=(s?' L':'M')+f1(x)+','+f1(y);e=' L'+f1(x)+','+f1(surf(x,t,a)+4)+e;}
    p.setAttribute('d',d+e+'Z');p.style.opacity=(.35+.15*Math.sin(t*.4+i)).toFixed(3);
   });
  }
 };

 /* ───────── 21-06 · 빛나는 호수 ─────────
    「물이 바닥까지 빛난다. 쓰던 노 하나가 없어져 있다. … 사라진 노를 대신하듯 여러 노가 떠오른다.」
    · 물: 바닥에서부터 빛이 차올라 물 전체가 밝다. 바닥의 모래 물결과 돌이 비치고, 빛 그물(물결 무늬)이 일렁이며,
      바닥에서 수면으로 빛줄기가 솟는다.
    · 노: 바닥에서 여러 노가 비스듬히 떠올라 수면에 눕는다. 노마다 날 모양·끝 칠·손잡이 천이 다르다
      (사라진 노의 생김새는 호수마다 무작위이므로 특정한 노를 그리지 않는다). 떠오를 때 작은 기포가 따른다. */
 THEMES[6]={
  skyTop:'#030a0c',skyMid:'#0a1d20',skyHorizon:'#1f5552',moon:'#c8f4ea',
  seaTop:'#6ccdbb',seaMid:'#9be4d4',seaBottom:'#e8fff8',
  crest:'#f2fffb',swell:'#5fb8a6',hatch:'#ffffff',boat:'#061210',rim:'#bff0e4',
  lamp:'#ffd27a',lampCore:'#fff4cf',bob:1,drift:.9
 };
 const BLADE={
  round:'M19,-1.6 C26,-6.4 40,-6.6 46,-1.4 Q47.4,0 46,1.4 C40,6.6 26,6.4 19,1.6 Z',
  square:'M19,-1.6 L24,-5.8 L46,-5.8 Q47,-5.8 47,-4.8 L47,4.8 Q47,5.8 46,5.8 L24,5.8 L19,1.6 Z',
  leaf:'M19,-1.6 C25,-6.6 36,-6.2 49,0 C36,6.2 25,6.6 19,1.6 Z',
  notch:'M19,-1.6 L25,-6 L47,-6 L42,0 L47,6 L25,6 L19,1.6 Z'
 };
 const TIPC=[null,'#c8323a','#1c1c1c','#f4f4ee','#e0a428'];
 const CLOTH=['#c8323a','#2d5fc0','#e8c040','#f4f4ee','#3a8a4a','#8a3ac0'];
 function oarMarkup(i){
  const kind=Object.keys(BLADE)[i%4],tip=TIPC[(i*3)%5],cloth=CLOTH[(i*5+1)%6],b=BLADE[kind];
  let wrap='';for(let k=0;k<5;k++){const x=-41+k*2.4;wrap+='<path d="M'+f1(x)+',-1.9 L'+f1(x+1.6)+',-1.9 L'+f1(x+.6)+',1.9 L'+f1(x-1)+',1.9 Z" fill="'+cloth+'"/>';}
  return '<g class="ov-oar" data-i="'+i+'">'+
   '<rect x="-46" y="-1.5" width="68" height="3" rx="1.5" fill="url(#ovWood)"/>'+
   '<path d="M-44,-.4 L18,-.6 M-30,.7 L10,.6" stroke="#6a4a2a" stroke-width=".3" opacity=".6"/>'+
   '<path d="'+b+'" fill="url(#ovWood)" stroke="#5a3c1e" stroke-width=".4"/>'+
   '<path d="M23,-2.6 C30,-3.2 38,-3 44,-1" stroke="#f0dcb0" stroke-width=".5" fill="none" opacity=".6"/>'+
   (tip?'<g clip-path="url(#ovClip'+(i%4)+')"><rect x="40" y="-8" width="12" height="16" fill="'+tip+'"/></g>':'')+
   '<rect x="-43.2" y="-2" width="12.6" height="4" rx="1" fill="'+cloth+'" opacity=".55"/>'+wrap+
   '<path d="M-42.6,2 Q-41,4.8 -38.6,3.4 M-36,2 Q-35,5.2 -33,4.4" stroke="'+cloth+'" stroke-width=".8" fill="none" stroke-linecap="round"/>'+   // 천 자락
   '<rect x="-48.4" y="-2.6" width="3.4" height="5.2" rx="1.4" fill="#7a5530"/>'+
  '</g>';
 }
 const OARS=8;
 function oarState(i,t,surf,a){
  const x=150+((i*97)%540),start=.3+i*.85,rise=6+(i%3)*1.4;
  const k=cl((t-start)/rise,0,1),e=1-Math.pow(1-k,2.2);
  const by=surf(x,t,a)+1.5,y0=194;
  const ang0=(i%2?-1:1)*(40+(i*13)%25),ang=ang0*(1-sm((k-.55)/.45))+Math.sin(t*.8+i)*(k>=1?3:1.5);
  const y=k<1?y0+(by-y0)*e:by+Math.sin(t*1.6+i)*.6,dx=k<1?Math.sin(t*.6+i)*6*(1-e):Math.sin(t*.25+i)*4+(t-start-rise)*.6;
  return {x:x+dx,y,ang,k,started:t>=start};
 }
 LAYERS[6]={
  under(th){
   let oars='',bub='',sh='',ca='';for(let i=0;i<OARS;i++)oars+=oarMarkup(i);
   for(let i=0;i<24;i++)bub+='<circle/>';for(let i=0;i<6;i++)sh+='<path/>';for(let i=0;i<9;i++)ca+='<path/>';
   let clips='';Object.keys(BLADE).forEach((k,j)=>clips+='<clipPath id="ovClip'+j+'"><path d="'+BLADE[k]+'"/></clipPath>');
   let bed='',stones='';
   for(let x=-20;x<=820;x+=10)bed+=(bed?' L':'M')+x+','+f1(186+Math.sin(x*.02)*2.4+Math.sin(x*.071)*1.2);
   for(let i=0;i<26;i++){const x=R(i)*800,y=188+R(i+40)*10,r=1.2+R(i+80)*3.4;stones+='<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="'+f1(r*1.5)+'" ry="'+f1(r*.8)+'" fill="'+(R(i+9)<.5?'#4f9c8e':'#6fb8a8')+'"/><ellipse cx="'+f1(x-r*.3)+'" cy="'+f1(y-r*.3)+'" rx="'+f1(r*.6)+'" ry="'+f1(r*.25)+'" fill="#d8fff4" opacity=".55"/>';}
   let rip='';for(let k=0;k<6;k++){let d='';for(let x=-20;x<=820;x+=8)d+=(d?' L':'M')+x+','+f1(191+k*1.8+Math.sin(x*.09+k*1.3)*.9);rip+='<path d="'+d+'"/>';}
   return '<defs>'+clips+
     '<linearGradient id="ovWood" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d8b07a"/><stop offset=".5" stop-color="#b08048"/><stop offset="1" stop-color="#7a5228"/></linearGradient>'+
     '<linearGradient id="ovBed" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#bff4e6"/><stop offset="1" stop-color="#8fd6c4"/></linearGradient>'+
     '<linearGradient id="ovShaft" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#ffffff" stop-opacity=".55"/><stop offset=".6" stop-color="#e6fff8" stop-opacity=".18"/><stop offset="1" stop-color="#e6fff8" stop-opacity="0"/></linearGradient>'+
     '<linearGradient id="ovVeil" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7fd6c4" stop-opacity=".18"/><stop offset=".6" stop-color="#a8ecdd" stop-opacity=".42"/><stop offset="1" stop-color="#d8fff4" stop-opacity=".55"/></linearGradient>'+
    '</defs>'+
    '<path d="'+bed+' L820,200 L-20,200 Z" fill="url(#ovBed)"/><g class="ov-bedrip" fill="none" stroke="#e8fff8" stroke-width=".6" opacity=".55">'+rip+'</g>'+stones+
    '<g class="ov-shafts" fill="url(#ovShaft)">'+sh+'</g>'+
    '<g class="ov-oars">'+oars+'</g>'+
    '<path class="ov-veil" fill="url(#ovVeil)"/>'+
    '<g class="ov-bub">'+bub+'</g>'+
    '<g class="ov-caus">'+ca+'</g>';
  },
  surface(th){let g='';for(let i=0;i<12;i++)g+='<ellipse/>';return '<g class="ov-glint">'+g+'</g>';},
  paint(el,c){
   const {t,a,surf}=c;
   let v='';for(let x=-20;x<=820;x+=20)v+=(v?' L':'M')+x+','+f1(surf(x,t,a)+1.2);
   el.querySelector('.ov-veil').setAttribute('d',v+' L820,200 L-20,200 Z');
   // 바닥에서 솟는 빛줄기
   el.querySelectorAll('.ov-shafts path').forEach((p,i)=>{
    const x=110+i*110+Math.sin(t*.3+i)*20,w=10+(i%3)*8,sw=Math.sin(t*.5+i*1.7)*18,top=surf(x,t,a)+2;
    p.setAttribute('d','M'+f1(x-w)+',196 L'+f1(x+w)+',196 L'+f1(x+w*.5+sw)+','+f1(top)+' L'+f1(x-w*.5+sw)+','+f1(top)+' Z');
    p.style.opacity=(.5+.3*Math.sin(t*.9+i*2)).toFixed(3);
   });
   // 빛 그물: 물결이 바닥에 만드는 일렁이는 빛 무늬
   el.querySelectorAll('.ov-caus path').forEach((p,i)=>{
    let d='';const y0=150+i*5.4;
    for(let x=-20;x<=820;x+=12){const y=y0+Math.sin(x*.045+t*(.9+i*.07)+i*1.9)*3+Math.sin(x*.11-t*.7+i)*1.4;d+=(d?' L':'M')+x+','+f1(y);}
    p.setAttribute('d',d);p.style.opacity=(.14+.1*Math.sin(t*1.2+i)).toFixed(3);
   });
   // 노들: 바닥에서 비스듬히 떠올라 수면에 눕는다
   const bubs=el.querySelectorAll('.ov-bub circle');
   el.querySelectorAll('.ov-oar').forEach(g=>{
    const i=+g.dataset.i,S=oarState(i,t,surf,a);
    g.setAttribute('transform','translate('+f1(S.x)+' '+f1(S.y)+') rotate('+f1(S.ang)+') scale(.72)');
    g.style.opacity=S.started?Math.min(1,(t-(.3+i*.85))/.8).toFixed(3):'0';
    for(let k=0;k<3;k++){const b=bubs[i*3+k];if(!b)continue;
     if(S.k>0&&S.k<1){const ph=((t*1.6+k*.33+i*.17)%1);b.setAttribute('cx',f1(S.x+Math.sin(t*4+k)*2+(k-1)*8));b.setAttribute('cy',f1(S.y-ph*24));b.setAttribute('r',f1(.6+ph*.8));b.style.opacity=((1-ph)*.8).toFixed(3);}
     else b.style.opacity='0';}
   });
   // 수면의 반짝임
   el.querySelectorAll('.ov-glint ellipse').forEach((e,i)=>{
    const per=2+(i%4)*.6,ph=((t+i*.7)/per)%1,cyc=Math.floor((t+i*.7)/per),x=130+((cyc*173+i*211)%560);
    e.setAttribute('cx',f1(x));e.setAttribute('cy',f1(surf(x,t,a)+.6));e.setAttribute('rx',f1(3+Math.sin(Math.PI*ph)*8));e.setAttribute('ry','.9');
    e.style.opacity=(Math.sin(Math.PI*ph)*.9).toFixed(3);
   });
  }
 };

 /* ───────── 21-08 ─────────
    「물빛이 없다. 아무것도 없다. 배에 달아둔 불빛만이 희미하게 일렁인다.」
    · 아무것도 그리지 않는다: 하늘·수평선·물결·물마루·비친 그림자·안개가 모두 없다(호수 번호 표시도 남기지 않음).
    · 배에 달린 등불만 희미하게 일렁이고, 그 빛이 닿는 뱃전 둘레만 겨우 드러난다. */
 THEMES[8]={
  skyTop:'#010102',skyMid:'#020203',skyHorizon:'#030305',moon:'#000000',
  seaTop:'#020203',seaMid:'#010102',seaBottom:'#000000',
  crest:'#000000',swell:'#000000',hatch:'#000000',boat:'#030304',rim:'#2a2620',
  lamp:'#e8a040',lampCore:'#ffd890',bob:.55,drift:.5
 };
 LAYERS[8]={
  surface(th){
   return '<defs><radialGradient id="voLight"><stop stop-color="#ffcf80" stop-opacity=".28"/><stop offset=".3" stop-color="#e8a040" stop-opacity=".1"/><stop offset=".7" stop-color="#a06020" stop-opacity=".03"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'+
    '<radialGradient id="voMask"><stop stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
    '<mask id="voM" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="200"><circle class="vo-mc" r="70" fill="url(#voMask)"/></mask></defs>'+
    '<circle class="vo-light" r="90" fill="url(#voLight)"/>'+
    '<g class="vo-rim" mask="url(#voM)"><path class="vo-hull"/></g>';
  },
  paint(el,c){
   const {t,x,y,roll,s}=c,r=roll*Math.PI/180,L=[51,-18.5];
   const lx=x+s*(L[0]*Math.cos(r)-L[1]*Math.sin(r)),ly=y+s*(L[0]*Math.sin(r)+L[1]*Math.cos(r));
   const fl=.72+.12*Math.sin(t*5.3)+.08*Math.sin(t*9.7+1.3)+.06*Math.sin(t*1.7);
   const li=el.querySelector('.vo-light');li.setAttribute('cx',f1(lx));li.setAttribute('cy',f1(ly));li.setAttribute('r',f1(80+fl*14));li.style.opacity=f2(fl);
   const mc=el.querySelector('.vo-mc');mc.setAttribute('cx',f1(lx));mc.setAttribute('cy',f1(ly));mc.setAttribute('r',f1(60+fl*12));
   // 등불이 비추는 뱃전 윤곽만 희미하게
   const hull=el.querySelector('.vo-hull');
   if(!hull.getAttribute('d'))hull.setAttribute('d','M-50,-11 L-44,-8 L38,-8 Q47,-9 55,-17 L52,-9 Q47,3 33,6 L-34,6 Q-46,4 -50,-11 Z M-3,-17 L-3,-53 M45,-8 L45,-25 L51,-25 L51,-22');
   hull.setAttribute('transform','translate('+f2(x)+' '+f2(y)+') rotate('+f2(roll)+') scale('+s+')');
   hull.style.opacity=f2(.55*fl);
   el.querySelectorAll('.lfx-lampglow').forEach(g=>g.style.opacity=f2(.55*fl));
  }
 };

 /* ───────── 21-09 · 풀빛 호수 ─────────
    「물이 풀빛이다. 호수 한가운데에 암초가 솟아 길을 막고 있다. 암초 위에는 아주 커다란 청기와 백기가 서 있다.
      우리 배에도 작은 청기와 백기가 한 자루씩 놓여 있다. 두 깃발 모두 올라가 있다.」
    · 물: 풀빛(누런 기가 도는 풀색). 물마루에 마른 풀 같은 빛.
    · 암초: 배 앞 호수 한가운데에 솟아 길을 막는 바위. 거친 바위 결과 층, 틈, 밑동에서 부서지는 물보라.
    · 깃발: 암초 위 아주 커다란 청기·백기(둘 다 올라가 펄럭임), 우리 배 고물에 작은 청기·백기(둘 다 올라감). */
 THEMES[9]={
  skyTop:'#161a10',skyMid:'#363d22',skyHorizon:'#7a7a48',moon:'#e8e4b0',
  seaTop:'#8c9a46',seaMid:'#5a6a28',seaBottom:'#232c0c',
  crest:'#ece2a8',swell:'#a89a5a',hatch:'#f0e8b0',boat:'#0b0c06',rim:'#b8b48a',
  lamp:'#ffc04a',lampCore:'#fff0b0',bob:.95,drift:.85
 };
 const REEF={x:512,y:139,s:.82};
 const REEF_D='M-112,6 C-104,-2 -98,-10 -88,-14 L-80,-24 L-70,-22 L-62,-38 L-50,-42 L-44,-56 L-30,-60 L-22,-74 L-8,-78 L2,-72 L12,-80 L24,-74 L30,-62 L44,-58 L52,-44 L64,-40 L72,-28 L84,-24 L96,-12 C104,-6 110,0 114,6 Z';
 function flagPath(W,H,t,ph,amp){
  let top='',bot='';
  for(let k=0;k<=10;k++){const u=k/10,x=u*W,wv=Math.sin(u*5.2-t*4.2+ph)*amp*u+Math.sin(u*9-t*6.1+ph)*amp*.3*u;top+=(k?' L':'M')+f1(x)+','+f1(wv-u*u*amp*.4);bot=' L'+f1(x)+','+f1(H+wv*1.1+u*u*amp*.5)+bot;}
  return top+bot+' Z';
 }
 function flagFolds(W,H,t,ph,amp){
  let d='';for(let k=1;k<10;k++){const u=k/10,sl=Math.cos(u*5.2-t*4.2+ph);if(Math.abs(sl)<.35){const x=u*W,wv=Math.sin(u*5.2-t*4.2+ph)*amp*u;d+='M'+f1(x)+','+f1(wv+1)+' L'+f1(x+sl*2)+','+f1(H+wv-1)+' ';}}
  return d;
 }
 LAYERS[9]={
  under(th){
   const n=N();let cr='';for(let i=0;i<7;i++)cr+='<path/>';let sp='';for(let i=0;i<10;i++)sp+='<circle/>';
   return '<defs>'+
     '<linearGradient id="rfRock" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8a8868"/><stop offset=".25" stop-color="#5e5c44"/><stop offset=".7" stop-color="#3a3a28"/><stop offset="1" stop-color="#22220f"/></linearGradient>'+
     '<linearGradient id="rfSide" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#000" stop-opacity=".35"/><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>'+
     (n?n.pattern('rfGrain','rf-grain',{size:128,cell:12,oct:4,rgb:[20,20,8],lo:.45,hi:.9,seed:63},60,60):'')+
     '<linearGradient id="fgBlue" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3a72e8"/><stop offset="1" stop-color="#1c44a8"/></linearGradient>'+
     '<linearGradient id="fgWhite" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#d8d8d0"/></linearGradient>'+
     '<linearGradient id="fgPole" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#5a4a30"/><stop offset=".5" stop-color="#a08860"/><stop offset="1" stop-color="#4a3a22"/></linearGradient>'+
    '</defs>'+
    '<g transform="translate('+REEF.x+' '+REEF.y+') scale('+REEF.s+')">'+
     '<path d="'+REEF_D+'" fill="url(#rfRock)"/>'+(n?'<path d="'+REEF_D+'" fill="url(#rfGrain)" opacity=".6"/>':'')+'<path d="'+REEF_D+'" fill="url(#rfSide)"/>'+
     '<path d="M-80,-24 L-56,-30 M-62,-38 L-36,-44 M-30,-60 L-6,-62 M12,-80 L18,-66 M30,-62 L48,-50 M64,-40 L80,-30 M-96,-6 L-70,-10 L-52,-6 M20,-30 L40,-26 L58,-30 M-40,-20 L-20,-26 L-4,-22" stroke="#20200e" stroke-width="1" fill="none" opacity=".65"/>'+
     '<path d="M-88,-14 L-80,-24 M-62,-38 L-50,-42 L-44,-56 M-30,-60 L-22,-74 L-8,-78 M12,-80 L24,-74 M44,-58 L52,-44 M64,-40 L72,-28" stroke="#c8c49a" stroke-width="1.1" fill="none" opacity=".45" stroke-linecap="round"/>'+
     // 커다란 깃대 둘
     '<rect x="-18" y="-128" width="3.2" height="56" fill="url(#fgPole)"/><circle cx="-16.4" cy="-129" r="2.4" fill="#c8b070"/>'+
     '<rect x="16" y="-126" width="3.2" height="52" fill="url(#fgPole)"/><circle cx="17.6" cy="-127" r="2.4" fill="#c8b070"/>'+
     '<g class="rf-fb" transform="translate(-14.8 -126)"><path class="fl-cloth" fill="url(#fgBlue)"/><path class="fl-fold" stroke="#0e2a70" stroke-width="1.6" fill="none" opacity=".35"/></g>'+
     '<g class="rf-fw" transform="translate(19.2 -124)"><path class="fl-cloth" fill="url(#fgWhite)"/><path class="fl-fold" stroke="#9a9a90" stroke-width="1.6" fill="none" opacity=".4"/></g>'+
    '</g>'+
    '<g class="rf-crash">'+cr+'</g><g class="rf-spray">'+sp+'</g>';
  },
  surface(th){
   // 우리 배의 작은 청기·백기(고물 쪽 깃대, 배와 함께 흔들림)
   return '<g class="bf-flags">'+
    '<rect x="-45" y="-40" width="1.4" height="32" fill="#5a4a30"/><rect x="-37" y="-38" width="1.4" height="30" fill="#5a4a30"/>'+
    '<g class="bf-b" transform="translate(-43.6 -39.6)"><path class="fl-cloth" fill="url(#fgBlue)"/></g>'+
    '<g class="bf-w" transform="translate(-35.6 -37.6)"><path class="fl-cloth" fill="url(#fgWhite)"/></g>'+
   '</g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const big=(sel,ph)=>{const g=el.querySelector(sel);g.querySelector('.fl-cloth').setAttribute('d',flagPath(44,28,t,ph,4.2));g.querySelector('.fl-fold').setAttribute('d',flagFolds(44,28,t,ph,4.2));};
   big('.rf-fb',0);big('.rf-fw',1.7);
   el.querySelector('.bf-b .fl-cloth').setAttribute('d',flagPath(11,7,t*1.2,.4,1.4));
   el.querySelector('.bf-w .fl-cloth').setAttribute('d',flagPath(11,7,t*1.2,2.2,1.4));
   el.querySelector('.bf-flags').setAttribute('transform',boatTf(c));
   // 암초 밑동에 부서지는 물: 거품 띠 · 튀는 물방울
   // 밑동 거품: 불규칙하게 부풀었다 꺼지는 거품 띠(여러 겹)
   const half=114*REEF.s;
   el.querySelectorAll('.rf-crash path').forEach((p,i)=>{
    let top='',bot='';const lay=i%3,sh=Math.floor(i/3);
    for(let x=REEF.x-half-8;x<=REEF.x+half+8;x+=5){
     const base=REEF.y+4*REEF.s+lay*2.2,n=Math.sin(x*.21+t*(1.6+lay*.4)+i*1.7)*1.4+Math.sin(x*.53-t*2.3+i)*.9+Math.sin(x*.09+t*.6+sh)*1.6;
     const hgt=Math.max(.4,1.6+n)*(1-lay*.25);top+=(top?' L':'M')+f1(x)+','+f1(base-hgt);bot=' L'+f1(x)+','+f1(base+hgt*.4)+bot;}
    p.setAttribute('d',top+bot+'Z');p.style.opacity=((.55-lay*.15)*(.75+.25*Math.sin(t*1.3+i))).toFixed(3);
   });
   el.querySelectorAll('.rf-spray circle').forEach((e,i)=>{
    const per=1.6+(i%3)*.4,ph=((t+i*.43)/per)%1,x=REEF.x-84+((Math.floor((t+i*.43)/per)*67+i*41)%168),y0=REEF.y+3;
    e.setAttribute('cx',f1(x+ph*6*(i%2?1:-1)));e.setAttribute('cy',f1(y0-Math.sin(Math.PI*ph)*14));e.setAttribute('r',f1(.8+(i%3)*.4));
    e.style.opacity=(Math.sin(Math.PI*ph)*.75).toFixed(3);
   });
  }
 };

 /* ───────── 21-10 · 둥근 호수 ─────────
    「청동빛 물이 둥글게 일렁인다. 물에 구멍이 하나 생긴다. 구멍 안쪽은 물빛이 없다.
      그보다 배에 가까운 곳에 또 하나가 생긴다. 구멍 사이의 간격이 점점 좁아진다.」
    · 물: 청동빛(녹청 위로 구릿빛 광택). 물결이 여러 중심에서 둥근 고리로 번진다.
    · 구멍: 배 앞쪽 먼 곳에 하나가 열리고, 그보다 배에 가까운 곳에 차례로 더 열린다. 구멍 사이 간격은 갈수록 좁아진다.
      구멍 안은 물빛이 없는 텅 빈 회흑색이고, 가장자리에는 물이 말려 내려가는 벽과 입술이 보인다. */
 THEMES[10]={
  skyTop:'#05090b',skyMid:'#0e1c20',skyHorizon:'#284a4e',moon:'#e8d2a0',
  seaTop:'#6f9c96',seaMid:'#3a5e5c',seaBottom:'#122426',
  crest:'#e6c88a',swell:'#b08a4a',hatch:'#f0d8a0',boat:'#05090a',rim:'#c8a870',
  lamp:'#ffc055',lampCore:'#ffeab0',bob:.9,drift:.6
 };
 // 구멍: [x, 수면 아래 깊이(앞쪽일수록 큼), 반지름, 열리는 시각] — 배에 가까워질수록 가장자리 간격이 좁아짐(40 → 22 → 8)
 const HOLES=[[600,8,20,.8],[518,15,22,2.6],[450,22,24,4.2],[392,29,26,5.6]];   // 열리는 시각은 배가 중앙에 도착한 뒤부터 센다
 LAYERS[10]={
  under(th){
   let rings='';for(let i=0;i<9;i++)rings+='<ellipse/>';
   let holes='';HOLES.forEach((h,i)=>{holes+='<g class="hl" data-i="'+i+'"><ellipse class="hl-ripple" fill="none"/><ellipse class="hl-ripple" fill="none"/>'+
    '<ellipse class="hl-lip" fill="url(#hlLip)"/><ellipse class="hl-void" fill="url(#hlVoid)"/><path class="hl-wall" fill="url(#hlWall)"/><path class="hl-pour"/><path class="hl-edge" fill="none"/></g>';});
   let sheen='';for(let i=0;i<10;i++)sheen+='<path/>';
   return '<defs>'+
     '<radialGradient id="hlVoid" cx=".5" cy=".6" r=".6"><stop stop-color="#0b0b0b"/><stop offset=".7" stop-color="#151515"/><stop offset="1" stop-color="#262626"/></radialGradient>'+
     '<linearGradient id="hlWall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c4ece4"/><stop offset=".3" stop-color="#6a9e98"/><stop offset=".7" stop-color="#2e4644"/><stop offset="1" stop-color="#2a2a2a" stop-opacity="0"/></linearGradient>'+
     '<radialGradient id="hlLip"><stop offset=".6" stop-color="#e0c080" stop-opacity="0"/><stop offset=".82" stop-color="#e0c080" stop-opacity=".45"/><stop offset="1" stop-color="#7a5a2a" stop-opacity="0"/></radialGradient>'+
     '<radialGradient id="rnRing"><stop offset=".86" stop-color="#e6c88a" stop-opacity="0"/><stop offset=".95" stop-color="#e6c88a" stop-opacity=".55"/><stop offset="1" stop-color="#e6c88a" stop-opacity="0"/></radialGradient>'+
    '</defs>'+
    '<g class="rn-sheen">'+sheen+'</g><g class="rn-rings">'+rings+'</g><g class="rn-holes">'+holes+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   // 둥근 물결: 여러 중심에서 번지는 고리(구리빛 광택)
   el.querySelectorAll('.rn-rings ellipse').forEach((e,i)=>{
    const per=5+(i%3),ph=((t+i*1.9)/per)%1,cyc=Math.floor((t+i*1.9)/per),cx=120+((cyc*137+i*251)%580),cy=surf(cx,t,a)+8+((i*7)%40);
    const rx=6+ph*90*(1+(cy-140)/60);e.setAttribute('cx',f1(cx));e.setAttribute('cy',f1(cy));e.setAttribute('rx',f1(rx));e.setAttribute('ry',f1(rx*.16));
    e.setAttribute('fill','url(#rnRing)');e.style.opacity=(Math.sin(Math.PI*ph)*.9).toFixed(3);
   });
   el.querySelectorAll('.rn-sheen path').forEach((p,i)=>{
    const per=4+i%3,ph=((t+i*1.1)/per)%1,cyc=Math.floor((t+i*1.1)/per),x=110+((cyc*191+i*149)%580),y=surf(x,t,a)+3+(i%4)*9,w=10+(i%3)*8;
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' Q'+f1(x)+','+f1(y-1.4)+' '+f1(x+w)+','+f1(y));p.style.opacity=(Math.sin(Math.PI*ph)*.55).toFixed(3);
   });
   // 구멍: 차례로 열림. 안은 물빛이 없는 텅 빈 회흑색, 가장자리에 물이 말려 내려감
   el.querySelectorAll('.hl').forEach(g=>{
    const i=+g.dataset.i,[x,dep,w,at]=HOLES[i],ta=t-(FX.ENTER_SECONDS||8),o=sm((ta-at)/1.1);
    if(o<=0){g.style.opacity='0';return;}g.style.opacity='1';
    const cy=surf(x,t,a)+dep,rx=w*o*(1+.03*Math.sin(t*2+i)),ry=rx*(.22+dep*.004);
    const lip=g.querySelector('.hl-lip');lip.setAttribute('cx',f1(x));lip.setAttribute('cy',f1(cy));lip.setAttribute('rx',f1(rx*1.25));lip.setAttribute('ry',f1(ry*1.35));
    const v=g.querySelector('.hl-void');v.setAttribute('cx',f1(x));v.setAttribute('cy',f1(cy));v.setAttribute('rx',f1(rx));v.setAttribute('ry',f1(ry));
    // 먼 쪽 안벽: 물이 벽을 이루며 아래로 말려 들어감
    const wall=g.querySelector('.hl-wall'),wh=ry*1.1;
    wall.setAttribute('d','M'+f1(x-rx)+','+f1(cy)+' A'+f1(rx)+','+f1(ry)+' 0 0 1 '+f1(x+rx)+','+f1(cy)+' L'+f1(x+rx*.82)+','+f1(cy+wh*.3)+' A'+f1(rx*.82)+','+f1(ry*.7)+' 0 0 0 '+f1(x-rx*.82)+','+f1(cy+wh*.3)+' Z');
    // 쏟아져 내리는 물줄기(안벽을 타고 흐르는 가는 결)
    let pd='';for(let k=0;k<7;k++){const u=-.8+k*.27,px=x+u*rx,py=cy-Math.sqrt(Math.max(0,1-u*u))*ry,ph=((t*1.4+k*.31)%1);pd+='M'+f1(px)+','+f1(py+ph*ry*.3)+' Q'+f1(px*.9+x*.1)+','+f1(py+ry*.4)+' '+f1(px*.8+x*.2)+','+f1(py+ph*ry*.3+ry*.75)+' ';}
    const pour=g.querySelector('.hl-pour');pour.setAttribute('d',pd);pour.style.opacity=(o*.28).toFixed(3);
    const ed=g.querySelector('.hl-edge');ed.setAttribute('d','M'+f1(x-rx)+','+f1(cy)+' A'+f1(rx)+','+f1(ry)+' 0 0 0 '+f1(x+rx)+','+f1(cy));
    g.querySelectorAll('.hl-ripple').forEach((r,k)=>{const ph=((t*.5+k*.5+i*.2)%1),R2=rx*(1.3+ph*1.6);r.setAttribute('cx',f1(x));r.setAttribute('cy',f1(cy));r.setAttribute('rx',f1(R2));r.setAttribute('ry',f1(R2*.22));r.style.opacity=((1-ph)*.5*o).toFixed(3);});
   });
  }
 };

 const css=
  // 21-05 안개
  '.lakefx[data-lake="5"]{background:#9aa19d;border-color:#8a928e;box-shadow:inset 0 0 50px #5a625e55,0 8px 30px #0006}'+
  '.lakefx[data-lake="5"] .lfx-corner{background:linear-gradient(90deg,#6a726e77,transparent 20%,transparent 80%,#6a726e77),linear-gradient(0deg,#5a625e66,transparent 24%,transparent 80%,#4a524e55)}'+
  '.lakefx[data-lake="5"] .lfx-vignette{box-shadow:inset 0 0 60px 12px #3a423e55}'+
  '.lakefx[data-lake="5"] .lfx-top{color:#262c29;text-shadow:0 1px 6px #fff8}'+
  '.lakefx[data-lake="5"] .lfx-mist rect{fill:#ffffff;opacity:.4}'+
  '.lakefx[data-lake="5"] .lfx-horizon{stroke:#6a726e;stroke-opacity:.18}'+
  '.lakefx .fg-wisps path{fill:#eef2ef}'+
  // 21-06 빛나는 물
  '.lakefx[data-lake="6"]{background:#041012;border-color:#4a8a80}'+
  '.lakefx[data-lake="6"] .lfx-corner{background:linear-gradient(90deg,#03100eb0,transparent 22%,transparent 78%,#03100eb0),linear-gradient(0deg,#0a3a3466,transparent 26%,transparent 76%,#03100eaa)}'+
  '.lakefx[data-lake="6"] .lfx-top{color:#d8fff4}'+
  '.lakefx .ov-caus path{fill:none;stroke:#ffffff;stroke-width:1.4;stroke-linecap:round}'+
  '.lakefx .ov-bub circle{fill:#ffffff;fill-opacity:.35;stroke:#ffffff;stroke-width:.35}'+
  '.lakefx .ov-glint ellipse{fill:#ffffff}'+
  // 21-08 없음
  '.lakefx[data-lake="8"]{background:#000;border-color:#141414;box-shadow:none}'+
  '.lakefx[data-lake="8"] .lfx-top,.lakefx[data-lake="8"] .lfx-crest,.lakefx[data-lake="8"] .lfx-fars,.lakefx[data-lake="8"] .lfx-horizon,.lakefx[data-lake="8"] .lfx-mist,'+
  '.lakefx[data-lake="8"] .lfx-ripples,.lakefx[data-lake="8"] .lfx-wake,.lakefx[data-lake="8"] .lfx-reflection,.lakefx[data-lake="8"] .lfx-glint,.lakefx[data-lake="8"] .lfx-grain{display:none}'+
  '.lakefx[data-lake="8"] .lfx-boat{opacity:.5!important}'+
  '.lakefx[data-lake="8"] .lfx-hull,.lakefx[data-lake="8"] .lfx-deck,.lakefx[data-lake="8"] .lfx-stay{stroke-opacity:0}'+
  '.lakefx[data-lake="8"] .lfx-corner{background:none}'+
  '.lakefx .vo-hull{fill:none;stroke:#e0a050;stroke-width:1.1;stroke-linejoin:round}'+
  // 21-09 풀빛
  '.lakefx[data-lake="9"]{background:#141808;border-color:#6a6a3a}'+
  '.lakefx[data-lake="9"] .lfx-corner{background:linear-gradient(90deg,#10140699,transparent 22%,transparent 78%,#10140699),linear-gradient(0deg,#0c1004cc,transparent 26%,transparent 76%,#10140688)}'+
  '.lakefx[data-lake="9"] .lfx-top{color:#f0ecc8}'+
  '.lakefx .rf-crash path{fill:#fffbe6}'+
  '.lakefx .rf-spray circle{fill:#fffbe8}'+
  // 21-10 둥근 호수
  '.lakefx[data-lake="10"]{background:#060c0e;border-color:#4a6a6a}'+
  '.lakefx[data-lake="10"] .lfx-top{color:#f0dcb0}'+
  '.lakefx .rn-sheen path{fill:none;stroke:#f0d090;stroke-width:1;stroke-linecap:round}'+
  '.lakefx .hl-ripple{stroke:#e6c88a;stroke-width:.8}'+
  '.lakefx .hl-pour{stroke:#cfeee8;stroke-width:.5;stroke-linecap:round;fill:none}'+
  '.lakefx .hl-edge{stroke:#f6dca0;stroke-width:1.2;stroke-opacity:.7}';
 const st=document.createElement('style');st.id='lake-themes-v025b';st.textContent=css;document.head.appendChild(st);
})();

/* Great Lake v0.2.5 · 21-07 핏빛 호수 진입 장면
   「물이 핏빛으로 끈적이고 비릿한 냄새가 난다. 물속에 붉은 나무들이 서 있다. 가지에는 열매가 꼬리를 위로 한 채 매달려 있다.」
   · 그리는 것: 끈적한 핏빛 물, 물속(수면 아래)에 서 있는 붉은 나무들.
   · 그리지 않는 것: 냄새, 열매(무엇이 매달려 있는지는 장면 글로만 상상하게 둔다).
   · 물: 무겁고 느린 너울, 두꺼운 광택. 수면 가까이는 조금 비쳐 나무 우듬지가 보이고, 깊을수록 검붉게 가려진다.
   · 나무: 화면 아래(물 밑바닥)에서 솟아 수면 바로 밑까지 뻗은 붉은 나무 여러 그루. 깊은 것일수록 흐리다.
     물속이라 가지가 아주 느리게 흔들리고, 우듬지 끝이 수면 바로 밑에서 어른거린다. */
(function(){
 'use strict';
 const FX=window.GREAT_LAKE_FX;if(!FX||!FX.themes||!FX.layers)return;
 const f1=n=>n.toFixed(1),N=()=>window.FxNoise;
 const R=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 FX.themes[7]={
  skyTop:'#090205',skyMid:'#22060c',skyHorizon:'#4c0f1a',moon:'#e08a8a',
  seaTop:'#9a2232',seaMid:'#5c0c1a',seaBottom:'#1c0206',
  crest:'#ff9a9a',swell:'#a02a3a',hatch:'#ffb0b0',boat:'#080203',rim:'#c88088',
  lamp:'#ffb050',lampCore:'#ffe2a8',bob:.62,drift:.7
 };
 // 가지를 갈래로 뻗는 나무(가늘어지는 면으로 그린다). 원점 = 밑동
 function tree(seed,H,W){
  let segs='';let n=0;const rr=()=>R(seed*31+(n++)*7.13);
  function br(x,y,ang,len,w,d){
   const x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len,bend=(rr()-.5)*len*.4,mx=(x+x2)/2+Math.cos(ang+Math.PI/2)*bend,my=(y+y2)/2+Math.sin(ang+Math.PI/2)*bend;
   const w2=w*.6,px=Math.cos(ang+Math.PI/2),py=Math.sin(ang+Math.PI/2);
   segs+='M'+f1(x+px*w)+','+f1(y+py*w)+' Q'+f1(mx+px*(w+w2)/2)+','+f1(my+py*(w+w2)/2)+' '+f1(x2+px*w2)+','+f1(y2+py*w2)+' L'+f1(x2-px*w2)+','+f1(y2-py*w2)+' Q'+f1(mx-px*(w+w2)/2)+','+f1(my-py*(w+w2)/2)+' '+f1(x-px*w)+','+f1(y-py*w)+' Z ';
   if(d>=5||len<4)return;
   const k=d===0?3:2+(rr()<.45?1:0);
   for(let j=0;j<k;j++){const spread=d===0?.85:.7,na=ang+(j-(k-1)/2)*spread+(rr()-.5)*.4;br(x2,y2,na,len*(.6+rr()*.2),w2,d+1);}
  }
  br(0,0,-Math.PI/2+(R(seed)-.5)*.16,H*.4,W,0);
  return segs;
 }
 // [x, 밑동 y(화면 아래 물 밑), 키, 굵기, 깊이 0 가까움 ~ 1 깊음, 씨앗]
 const TREES=[[352,250,104,4.6,.15,5],[548,252,110,5,.1,9],[214,246,92,4,.35,3],[456,244,80,3.4,.55,7],[650,246,88,3.8,.4,11],[150,240,66,2.8,.75,13],[300,238,62,2.6,.8,17],[600,238,64,2.8,.85,19]];
 const TG=TREES.map(T=>tree(T[5],T[2],T[3]));
 FX.layers[7]={
  sky(th){
   return '<defs><radialGradient id="btHaze" cx=".5" cy="1" r=".7"><stop stop-color="#8a1a28" stop-opacity=".45"/><stop offset="1" stop-color="#3a0610" stop-opacity="0"/></radialGradient></defs>'+
    '<ellipse cx="420" cy="134" rx="460" ry="60" fill="url(#btHaze)"/>';
  },
  under(th){
   const n=N();
   // 깊은 나무부터 그려 가까운 나무가 앞에 오도록
   const order=TREES.map((T,i)=>i).sort((a,b)=>TREES[b][4]-TREES[a][4]);
   let tr='';order.forEach(i=>{const T=TREES[i];tr+='<g class="bt" data-i="'+i+'"><path d="'+TG[i]+'" fill="url(#btBark)"/>'+(n?'<path d="'+TG[i]+'" fill="url(#btGrain)" opacity=".45"/>':'')+'<path d="'+TG[i]+'" fill="url(#btDeep)" opacity="'+(.25+T[4]*.6).toFixed(2)+'"/></g>';});
   return '<defs>'+
     '<linearGradient id="btBark" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#6a0c1a"/><stop offset=".35" stop-color="#d0343f"/><stop offset=".6" stop-color="#a01c2c"/><stop offset="1" stop-color="#4a0610"/></linearGradient>'+
     '<linearGradient id="btDeep" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5c0c1a" stop-opacity=".2"/><stop offset="1" stop-color="#1c0206"/></linearGradient>'+
     (n?n.pattern('btGrain','bt-grain',{size:128,cell:10,oct:3,rgb:[30,0,6],lo:.5,hi:.9,stretch:[.25,1.6],seed:17},40,60):'')+
     '<linearGradient id="btVeil" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#9a2232" stop-opacity=".18"/><stop offset=".25" stop-color="#6a1020" stop-opacity=".42"/><stop offset=".7" stop-color="#2a040c" stop-opacity=".8"/><stop offset="1" stop-color="#120104" stop-opacity=".95"/></linearGradient>'+
     '<linearGradient id="btShaft" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff8a8a" stop-opacity=".22"/><stop offset="1" stop-color="#ff6070" stop-opacity="0"/></linearGradient>'+
    '</defs>'+
    '<g class="bt-trees" clip-path="url(#lfxBelow)">'+tr+'</g>'+
    '<path class="bt-veil" fill="url(#btVeil)"/>'+
    '<g class="bt-shaft" fill="url(#btShaft)"><path/><path/><path/></g>'+
    '<g class="bt-tips"><path/><path/><path/><path/><path/></g>'+
    '<g class="bt-gloss"><path/><path/><path/></g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   // 물속 나무: 아주 느린 물살에 흔들림
   el.querySelectorAll('.bt').forEach(g=>{const i=+g.dataset.i,T=TREES[i],sw=Math.sin(t*.35+i*1.3)*1.1+Math.sin(t*.9+i)*.35;
    g.setAttribute('transform','translate('+T[0]+' '+T[1]+') rotate('+f1(sw)+')');});
   // 물빛 덮개: 수면부터 아래로 갈수록 짙어져 나무 밑동을 가림
   let v='';for(let x=-20;x<=820;x+=20)v+=(v?' L':'M')+x+','+f1(surf(x,t,a)+1);
   el.querySelector('.bt-veil').setAttribute('d',v+' L820,200 L-20,200 Z');
   // 수면 아래로 비스듬히 스며드는 흐린 빛
   el.querySelectorAll('.bt-shaft path').forEach((p,i)=>{const x=200+i*190+Math.sin(t*.2+i)*30,top=surf(x,t,a)+2,sw=Math.sin(t*.3+i*2)*14;
    p.setAttribute('d','M'+f1(x-14)+','+f1(top)+' L'+f1(x+14)+','+f1(top)+' L'+f1(x+40+sw)+',200 L'+f1(x+6+sw)+',200 Z');p.style.opacity=(.6+.4*Math.sin(t*.6+i)).toFixed(3);});
   // 우듬지 끝이 수면 바로 밑에서 어른거림: 가까운 나무 위 수면이 살짝 어둡게 일렁임
   el.querySelectorAll('.bt-tips path').forEach((p,i)=>{const T=TREES[i%2?1:0],x=T[0]+(i-2)*22+Math.sin(t*.5+i)*6,y=surf(x,t,a)+4+(i%3)*2,w=14+(i%3)*6;
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' Q'+f1(x)+','+f1(y+2.4+Math.sin(t*1.1+i))+' '+f1(x+w)+','+f1(y)+' Q'+f1(x)+','+f1(y-1)+' '+f1(x-w)+','+f1(y)+' Z');p.style.opacity=(.35+.2*Math.sin(t*.8+i*1.7)).toFixed(3);});
   // 두꺼운 광택: 무거운 물 위에 번들거리는 넓은 반사
   el.querySelectorAll('.bt-gloss path').forEach((p,i)=>{
    let d='',e='';for(let x=-20;x<=820;x+=20){const y=surf(x,t,a)+3+i*9+Math.sin(x*.01+t*.2+i*2)*2;d+=(d?' L':'M')+x+','+f1(y);e=' L'+x+','+f1(y+1.4+i*.6)+e;}
    p.setAttribute('d',d+e+'Z');p.style.opacity=((.22-i*.06)*(.7+.3*Math.sin(t*.5+i))).toFixed(3);
   });
  }
 };
 const css=
  '.lakefx[data-lake="7"]{background:#0e0306;border-color:#6a2a34}'+
  '.lakefx[data-lake="7"] .lfx-corner{background:linear-gradient(90deg,#120306c0,transparent 22%,transparent 78%,#120306c0),linear-gradient(0deg,#0c0204e0,transparent 26%,transparent 76%,#10030799)}'+
  '.lakefx[data-lake="7"] .lfx-top{color:#f0c4c8}'+
  '.lakefx[data-lake="7"] .lfx-horizon{stroke:#c06070;stroke-opacity:.18}'+
  '.lakefx .bt-tips path{fill:#2a040c}'+
  '.lakefx .bt-gloss path{fill:#ffc0c4}';
 const st=document.createElement('style');st.id='lake-themes-v025c';st.textContent=css;document.head.appendChild(st);
})();

/* Great Lake v0.2.5 · 호수별 진입 장면 테마 (21-11 ~ 21-15)
   진입 묘사에서 구체적인 것만 그린다(소리·기분처럼 보이지 않는 것은 그리지 않음). */
(function(){
 'use strict';
 const FX=window.GREAT_LAKE_FX;if(!FX||!FX.themes||!FX.layers)return;
 const THEMES=FX.themes,LAYERS=FX.layers,N=()=>window.FxNoise;
 const f1=n=>n.toFixed(1),f2=n=>n.toFixed(2),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=k=>{k=cl(k,0,1);return k*k*(3-2*k);};
 const R=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 const boatTf=c=>'translate('+f2(c.x)+' '+f2(c.y)+') rotate('+f2(c.roll)+') scale('+c.s+')';

 /* ───────── 21-11 · 바람 호수 ─────────
    「레몬빛 물 너머로 돛이 저절로 펴진다. 바람이 어느 쪽에서 부는지 알 수 없다.」
    · 물: 레몬빛. 하늘은 분홍빛 저녁.
    · 돛: 우리 배의 접혀 있던 돛이 저절로 풀려 펴진다(돛폭 이음선, 두 칸의 축범줄 띠).
    · 바람의 방향을 알 수 없음: 돛배가 부푸는 쪽이 이따금 뒤바뀌고, 돛대 끝 깃발도 방향을 바꾸며,
      수면을 스치는 잔물결 자국(바람 자국)이 제각기 다른 방향으로 지나간다. */
 THEMES[11]={
  skyTop:'#2a1c30',skyMid:'#7a4a66',skyHorizon:'#eeaec1',moon:'#fff0e0',
  seaTop:'#f4e47e',seaMid:'#d8bf4a',seaBottom:'#8a7420',
  crest:'#fffbe0',swell:'#c8a838',hatch:'#fff6c0',boat:'#140f0a',rim:'#6a5a3a',
  lamp:'#ffb050',lampCore:'#fff0c0',bob:1,drift:.9
 };
 function windAt(t){return Math.sin(t*.31)*.7+Math.sin(t*.83+1.7)*.45+Math.sin(t*1.9)*.12;}   // -1..1, 방향이 수시로 뒤바뀜
 LAYERS[11]={
  under(th){
   const n=N();let g='';for(let i=0;i<6;i++)g+='<ellipse data-i="'+i+'"/>';
   return '<defs>'+(n?n.pattern('wdPaw','wd-paw',{size:128,cell:5,oct:2,rgb:[120,96,20],lo:.5,hi:.85,stretch:[2.5,1],seed:31},60,30):'')+
    '<radialGradient id="wdPawM"><stop stop-color="#fff" stop-opacity=".9"/><stop offset=".7" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
    '<mask id="wdMask" maskContentUnits="objectBoundingBox"><ellipse cx=".5" cy=".5" rx=".5" ry=".5" fill="url(#wdPawM)"/></mask></defs>'+
    '<g class="wd-paws">'+g+'</g>';
  },
  surface(th){
   let seams='';for(let k=1;k<5;k++)seams+='<path class="sl-seam" data-k="'+k+'"/>';
   return '<defs><linearGradient id="slCloth" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#e8dcc0"/><stop offset=".5" stop-color="#fbf4e2"/><stop offset="1" stop-color="#d8caa8"/></linearGradient>'+
    '<linearGradient id="slShade" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#000" stop-opacity=".22"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>'+
    '<g class="sl-g"><path class="sl-furl"/><path class="sl-sail" fill="url(#slCloth)"/><path class="sl-shade" fill="url(#slShade)"/>'+seams+
    '<path class="sl-reef" data-k="0"/><path class="sl-reef" data-k="1"/><path class="sl-rim"/><path class="sl-sheet"/><path class="sl-pen"/></g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const g=el.querySelector('.sl-g');g.setAttribute('transform',boatTf(c));
   const k=sm((t-.9)/2.2),w=windAt(t),bel=w*7*k;
   // 돛 꼭짓점(배 기준): 돛대 쪽 앞변은 고정, 뒷변이 펴지며 바람 따라 부푼다
   const luffTop=[-3,-51],luffBot=[-3,-19],peak=[-3-24*k,-52+2*(1-k)],clew=[-3-40*k,-19];
   const P=(u,v)=>{ // u 0(돛대)→1(뒷변), v 0(위)→1(아래)
    const xT=luffTop[0]+(peak[0]-luffTop[0])*u,yT=luffTop[1]+(peak[1]-luffTop[1])*u,xB=luffBot[0]+(clew[0]-luffBot[0])*u,yB=luffBot[1]+(clew[1]-luffBot[1])*u;
    const x=xT+(xB-xT)*v,y=yT+(yB-yT)*v,b=Math.sin(Math.PI*u)*Math.sin(Math.PI*(.15+.85*v));
    return [x+bel*b*.55,y-Math.abs(bel)*b*.25];};
   let d='M'+P(0,0).map(f1).join(',');
   for(let s=1;s<=8;s++)d+=' L'+P(s/8,0).map(f1).join(',');
   for(let s=1;s<=8;s++)d+=' L'+P(1,s/8).map(f1).join(',');
   for(let s=7;s>=0;s--)d+=' L'+P(s/8,1).map(f1).join(',');
   d+=' Z';
   const sail=el.querySelector('.sl-sail');sail.setAttribute('d',d);el.querySelector('.sl-shade').setAttribute('d',d);el.querySelector('.sl-rim').setAttribute('d',d);
   [sail,el.querySelector('.sl-shade'),el.querySelector('.sl-rim')].forEach(e=>e.style.opacity=k>.02?'1':'0');
   el.querySelectorAll('.sl-seam').forEach(p=>{const u=+p.dataset.k/5;let s='';for(let v=0;v<=6;v++)s+=(v?' L':'M')+P(u,v/6).map(f1).join(',');p.setAttribute('d',s);p.style.opacity=k.toFixed(2);});
   // 두 칸의 축범줄 띠(접을 수 있는 칸)와 축범끈
   el.querySelectorAll('.sl-reef').forEach(p=>{const v=+p.dataset.k?.62:.36;let s='';for(let u=0;u<=8;u++)s+=(u?' L':'M')+P(u/8,v).map(f1).join(',');
    for(let u=1;u<8;u++){const q=P(u/8,v);s+=' M'+f1(q[0])+','+f1(q[1]-1)+' L'+f1(q[0]+.4)+','+f1(q[1]+1.6);}
    p.setAttribute('d',s);p.style.opacity=k.toFixed(2);});
   // 접혀 있던 돛 뭉치(펴지기 전)
   el.querySelector('.sl-furl').setAttribute('d','M-5,-50 Q-7,-35 -5,-20 L-1,-20 Q1,-35 -1,-50 Z');el.querySelector('.sl-furl').style.opacity=(1-k).toFixed(2);
   const cq=P(1,1);el.querySelector('.sl-sheet').setAttribute('d','M'+f1(cq[0])+','+f1(cq[1])+' Q'+f1((cq[0]-44)/2)+','+f1(-12)+' -44,-10');el.querySelector('.sl-sheet').style.opacity=k.toFixed(2);
   // 돛대 끝 깃발: 바람 방향 따라 뒤집힘
   const pw=w*10,fl=Math.sin(t*9)*1.4;el.querySelector('.sl-pen').setAttribute('d','M-3,-53 L'+f1(-3+pw*1.6)+','+f1(-51.4+fl)+' L-3,-49.6 Z');
   // 바람 자국: 수면을 스치는 잔물결 무리가 제각기 다른 방향으로
   el.querySelectorAll('.wd-paws ellipse').forEach((e,i)=>{
    const per=5+i%3,ph=((t+i*1.3)/per)%1,cyc=Math.floor((t+i*1.3)/per),dir=R(cyc*7+i)<.5?-1:1,x0=150+R(cyc*3+i)*500,x=x0+dir*ph*140,y=surf(x,t,a)+6+R(cyc+i*5)*40;
    e.setAttribute('cx',f1(x));e.setAttribute('cy',f1(y));e.setAttribute('rx',f1(40+R(i)*30));e.setAttribute('ry',f1(4+R(i+3)*4));
    e.setAttribute('fill','url(#wdPaw)');e.setAttribute('mask','url(#wdMask)');e.style.opacity=(Math.sin(Math.PI*ph)*.8).toFixed(3);
   });
  }
 };

 /* ───────── 21-12 · 파도 호수 ─────────
    「사방이 온통 벽청빛 파도로 일렁인다. 앞쪽에 유독 커다란 파도가 하나 솟아 있다. 그것은 무너지지 않는다.」
    · '커다란 파도'는 진짜 물결이 아니라 파도라고 부를 수밖에 없는 무언가다. 모양만 파도를 닮았다.
      - 주위 물은 모두 일렁이는데, 그것만은 완전히 멈춰 있다(흔들림·흐름·거품의 움직임이 없음).
      - 물이 아닌 듯한 무른 광택 없는 겉면에, 지층 같은 결이 겹겹이 모양을 따라 굳어 있다.
      - 물마루의 '거품'은 갈고리처럼 굳은 말림이고, 그 끝에서 떨어지던 물방울들은 공중에 그대로 멈춰 있다.
      - 밑동 둘레만 물결이 잦아들어 잔잔하고, 물에 비친 모습은 흔들리지 않는다.
      - 표면을 미끄러지는 희미한 빛만이 그것이 단단한 무언가라는 걸 드러낸다.
    · 주위 물: 벽청빛 잔파도가 사방에서 쉼 없이 솟았다 꺼지고 배가 크게 흔들린다. */
 THEMES[12]={
  skyTop:'#060c14',skyMid:'#13253a',skyHorizon:'#2e4f6e',moon:'#d8e8f4',
  seaTop:'#4f86a8',seaMid:'#244e6c',seaBottom:'#0a1e2e',
  crest:'#e6f4ff',swell:'#6a9ac0',hatch:'#dff0ff',boat:'#03070b',rim:'#9ab8cc',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:1.7,drift:.8
 };
 const WV={x:530,base:137};
 const WAVE_D='M150,8 C110,2 80,-40 48,-78 C30,-98 6,-108 -18,-104 C-40,-100 -56,-86 -64,-70 C-68,-62 -62,-56 -54,-60 C-48,-64 -46,-72 -38,-74 C-30,-76 -26,-66 -30,-52 C-38,-26 -70,-4 -120,8 Z';
 // 물마루의 굳은 갈고리 말림
 const CLAWS=[[-60,-66,-.4,1],[-50,-84,-.1,1.1],[-36,-96,.2,1.15],[-18,-103,.5,1.2],[2,-104,.75,1.15],[20,-99,1,1.05],[36,-90,1.25,.95]];
 function claw(x,y,r,s){const c=Math.cos(r),sn=Math.sin(r),P=(u,v)=>f1(x+(u*c-v*sn)*s)+','+f1(y+(u*sn+v*c)*s);
  return 'M'+P(-6,2)+' C'+P(-6,-6)+' '+P(2,-9)+' '+P(5,-4)+' C'+P(7,-1)+' '+P(4,2)+' '+P(1,0)+' C'+P(3,-3)+' '+P(0,-5)+' '+P(-2,-2)+' C'+P(-3,0)+' '+P(-1,3)+' '+P(-6,2)+' Z';}
 // 공중에 멈춘 물방울
 const DROPS=[[-66,-58,1.4],[-70,-44,1.1],[-64,-30,.9],[-74,-36,.8],[-58,-48,.7],[-72,-22,.7],[-60,-14,.6],[-78,-52,.6],[-52,-36,.5]];
 LAYERS[12]={
  under(th){
   const n=N();
   // 지층 같은 결: 모양을 따라 안쪽으로 겹겹이 줄어드는 띠
   let bands='';const C=[40,10],cols=['#1c4660','#235472','#1a405a','#2a5e7e','#1e4a66','#2f6886','#214e6c','#3a7898'];
   for(let k=0;k<8;k++){const f=1-k*.105;bands+='<path d="'+WAVE_D+'" fill="'+cols[k]+'" transform="translate('+f1(C[0]*(1-f))+' '+f1(C[1]*(1-f))+') scale('+f2(f)+')"/>';}
   let lines='';for(let k=1;k<9;k++){const f=1-k*.105+.02;lines+='<path d="'+WAVE_D+'" transform="translate('+f1(C[0]*(1-f))+' '+f1(C[1]*(1-f))+') scale('+f2(f)+')"/>';}
   let claws='';CLAWS.forEach(c=>{claws+='<path d="'+claw(c[0],c[1],c[2],c[3])+'"/>';});
   let drops='';DROPS.forEach(d=>{drops+='<g><ellipse cx="'+d[0]+'" cy="'+d[1]+'" rx="'+f2(d[2])+'" ry="'+f2(d[2]*1.35)+'" fill="#bcd8e8" opacity=".85"/><circle cx="'+f1(d[0]-d[2]*.35)+'" cy="'+f1(d[1]-d[2]*.5)+'" r="'+f2(d[2]*.3)+'" fill="#fff"/></g>';});
   return '<defs>'+
     '<clipPath id="wvClip"><path d="'+WAVE_D+'"/></clipPath>'+
     '<linearGradient id="wvShade" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#000" stop-opacity="0"/><stop offset=".55" stop-color="#03101a" stop-opacity=".25"/><stop offset="1" stop-color="#03101a" stop-opacity=".6"/></linearGradient>'+
     '<linearGradient id="wvSheen" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#cfe6f4" stop-opacity="0"/><stop offset=".5" stop-color="#cfe6f4" stop-opacity=".3"/><stop offset="1" stop-color="#cfe6f4" stop-opacity="0"/></linearGradient>'+
     (n?n.pattern('wvMat','wv-mat',{size:128,cell:8,oct:3,rgb:[4,16,26],lo:.45,hi:.9,seed:52},50,50):'')+
     '<linearGradient id="wvRefF" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
     '<mask id="wvRefM" maskUnits="userSpaceOnUse" x="300" y="130" width="500" height="70"><rect x="300" y="'+(WV.base+4)+'" width="500" height="60" fill="url(#wvRefF)"/></mask>'+
     '<radialGradient id="wvCalm"><stop stop-color="#2c5e80" stop-opacity=".95"/><stop offset=".7" stop-color="#2c5e80" stop-opacity=".6"/><stop offset="1" stop-color="#2c5e80" stop-opacity="0"/></radialGradient>'+
    '</defs>'+
    // 밑동 둘레의 잔잔한 물 · 흔들리지 않는 비친 모습
    '<ellipse cx="'+(WV.x+10)+'" cy="'+(WV.base+8)+'" rx="190" ry="20" fill="url(#wvCalm)"/>'+
    '<g mask="url(#wvRefM)"><g transform="translate('+WV.x+' '+(WV.base+16)+') scale(1 -.7)" opacity=".5">'+bands+'</g></g>'+
    '<g class="wv" transform="translate('+WV.x+' '+WV.base+')">'+
     '<g clip-path="url(#wvClip)">'+bands+(n?'<rect x="-140" y="-120" width="300" height="140" fill="url(#wvMat)" opacity=".5"/>':'')+
      '<g class="wv-lines" fill="none">'+lines+'</g>'+
      '<path d="'+WAVE_D+'" fill="url(#wvShade)"/>'+
      '<rect class="wv-sheen" x="-60" y="-120" width="60" height="150" fill="url(#wvSheen)" transform="skewX(-25)"/></g>'+
     '<path class="wv-rim" d="M-64,-70 C-56,-86 -40,-100 -18,-104 C6,-108 30,-98 48,-78" fill="none"/>'+
     '<g class="wv-claws">'+claws+'</g><g class="wv-drops">'+drops+'</g>'+
    '</g>';
  },
  surface(th){let s='';for(let i=0;i<4;i++)s+='<path class="wc-f" data-i="'+i+'"/><path class="wc-l" data-i="'+i+'"/>';return '<defs><linearGradient id="wcFill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#9ccbe4" stop-opacity=".55"/><stop offset="1" stop-color="#2a5a7a" stop-opacity="0"/></linearGradient></defs><g class="wv-chop">'+s+'</g>';},
  paint(el,c){
   const {t,a,surf}=c;
   // 그것: 모양은 완전히 멈춰 있고, 희미한 빛만 겉면을 아주 느리게 미끄러짐
   const sh=el.querySelector('.wv-sheen');sh.setAttribute('x',f1(-170+((t*9)%300)));
   // 사방의 잔파도: 솟았다 꺼짐. 그것의 밑동 둘레에서만 잦아든다
   for(let i=0;i<4;i++){
    const y0=8+i*13,h=2.6+i*1.1;let d='',bot='';
    for(let x=-20;x<=820;x+=5){const calm=1-Math.exp(-Math.pow((x-WV.x-10)/(110+i*20),2))*(1-i*.15),ph=x*(.09-i*.012)-t*(1.6+i*.3)+i*2,pk=Math.pow(Math.abs(Math.sin(ph)),2.4)*h*calm,y=surf(x,t,a)+y0-pk;d+=(d?' L':'M')+x+','+f1(y);bot=' L'+x+','+f1(surf(x,t,a)+y0+3+i)+bot;}
    const F=el.querySelector('.wc-f[data-i="'+i+'"]'),L=el.querySelector('.wc-l[data-i="'+i+'"]');
    F.setAttribute('d',d+bot+'Z');F.style.opacity=(.75-i*.12).toFixed(3);L.setAttribute('d',d);L.style.opacity=(.55-i*.1).toFixed(3);
   }
  }
 };

 /* ───────── 21-13 · 떠다니는 호수 ─────────
    「나뭇가지와 나뭇잎이 수면을 온통 덮었다. 끝이 갈라진 가지 하나가 뱃전을 스치며 뒤로 흘러간다.」
    · 수면: 크기·모양·빛이 다른 나뭇잎과 잔가지가 물을 거의 다 덮고, 배 반대쪽(뒤)으로 천천히 떠간다.
    · 끝이 갈라진 가지: 배 앞에서 떠와 뱃전을 스치며 뒤로 흘러가 사라진다. */
 THEMES[13]={
  skyTop:'#0a0d08',skyMid:'#1e261a',skyHorizon:'#4a5a40',moon:'#e0e8c8',
  seaTop:'#5a6a48',seaMid:'#34402a',seaBottom:'#141a10',
  crest:'#c8d4a8',swell:'#6a7a54',hatch:'#d8e4c0',boat:'#070906',rim:'#a8b490',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.8,drift:.6
 };
 const LEAF=[
  'M0,-2.6 C3.6,-3.2 7.6,-1.6 10,0 C7.6,1.6 3.6,3.2 0,2.6 C-1.4,1.2 -1.4,-1.2 0,-2.6 Z',
  'M0,-4 C3.6,-4.4 6.6,-2 6.8,0 C6.6,2 3.6,4.4 0,4 C-2,2.6 -2,-2.6 0,-4 Z',
  'M0,0 L2.4,-4.8 L3.6,-2 L7,-4.2 L6.4,-.8 L9.6,0 L6.4,.8 L7,4.2 L3.6,2 L2.4,4.8 Z',
  'M0,-1.6 C4,-2.6 10,-2 14,0 C10,2 4,2.6 0,1.6 C-.8,.6 -.8,-.6 0,-1.6 Z'];
 const LC=['#7a8a3a','#9aa448','#c8a040','#8a5a28','#5a6a2a','#b07a30','#6a7a40'];
 function leafStrip(seed,count,y0,y1,s0,s1){
  let s='';
  for(let rep=0;rep<2;rep++)for(let i=0;i<count;i++){
   const x=R(seed+i)*800+rep*800,y=y0+R(seed+i+500)*(y1-y0),u=(y-y0)/(y1-y0||1),sc=s0+(s1-s0)*u,k=Math.floor(R(seed+i+900)*LEAF.length),col=LC[Math.floor(R(seed+i+300)*LC.length)],r=R(seed+i+700)*360;
   if(R(seed+i+1100)<.12)s+='<path d="M'+f1(x)+','+f1(y)+' l'+f1(14*sc)+','+f1(-2*sc)+' m'+f1(-6*sc)+','+f1(1*sc)+' l'+f1(4*sc)+','+f1(-3*sc)+'" stroke="#4a3418" stroke-width="'+f2(.9*sc)+'" fill="none" stroke-linecap="round"/>';
   else s+='<g transform="translate('+f1(x)+' '+f1(y)+') scale('+f2(sc*1.25)+' '+f2(sc*.5)+') rotate('+f1(r)+')"><path d="'+LEAF[k]+'" fill="'+col+'"/><path d="M0,0 L'+(k===3?13:k===2?9:k===1?6:9)+',0" stroke="#2a2a10" stroke-width=".35" opacity=".55"/></g>';
  }
  return s;
 }
 const FORK='<g class="fk-br"><path d="M-46,0 C-30,-1.6 -10,-1.2 6,-.4 C14,-.2 20,-1 26,-3.4 L44,-10 M20,-.6 C28,0 36,2 46,6" stroke="#4a3018" stroke-width="2.6" fill="none" stroke-linecap="round"/>'+
  '<path d="M-46,0 C-30,-1.6 -10,-1.2 6,-.4" stroke="#8a6438" stroke-width=".8" fill="none" opacity=".7"/>'+
  '<path d="M-20,-1 L-26,-7 M-6,-.8 L-2,-6" stroke="#4a3018" stroke-width="1.2" stroke-linecap="round"/>'+
  '<g transform="translate(-26 -7) rotate(-120) scale(.8 .45)"><path d="'+LEAF[0]+'" fill="#8a9a40"/></g><g transform="translate(-2 -6) rotate(-60) scale(.8 .45)"><path d="'+LEAF[0]+'" fill="#a0a848"/></g>'+
  '<g transform="translate(40 -8) rotate(-30) scale(.7 .4)"><path d="'+LEAF[1]+'" fill="#c8a040"/></g></g>';
 LAYERS[13]={
  sky(th){
   return '<defs><linearGradient id="lvFar" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3a4630"/><stop offset="1" stop-color="#4c5a3c"/></linearGradient></defs>'+
    '<rect x="0" y="117" width="800" height="22" fill="url(#lvFar)"/>'+
    '<g class="lv-s" data-k="0">'+leafStrip(11,190,118,134,.4,.65)+'</g>';
  },
  under(th){const n=N();return '<defs>'+(n?n.pattern('lvMat','lv-mat',{size:256,cell:9,oct:3,rgb:[70,60,28],lo:.4,hi:.8,stretch:[2,1],seed:91},120,40):'')+'</defs>'+(n?'<g class="lv-m"><rect x="0" y="126" width="1600" height="80" fill="url(#lvMat)" opacity=".75" clip-path="url(#lfxBelow)"/></g>':'')+'<g class="lv-s" data-k="1">'+leafStrip(37,170,134,160,.7,1.1)+'</g>';},
  surface(th){return '<g class="lv-s" data-k="2">'+leafStrip(71,90,160,204,1,1.6)+'</g><g class="lv-fork">'+FORK+'</g>';},
  paint(el,c){
   const {t,a,surf}=c;
   const V=[4,7,11];
   const lm=el.querySelector('.lv-m');if(lm)lm.setAttribute('transform','translate('+f1(-((t*7)%120))+' 0)');
   el.querySelectorAll('.lv-s').forEach(g=>{const k=+g.dataset.k,o=(t*V[k])%800;g.setAttribute('transform','translate('+f1(-o)+' '+f1(Math.sin(t*1.1+k)*(k+.5)*.8+(k===1?Math.sin(t*.6)*1:0))+')');});
   // 끝이 갈라진 가지: 배 앞에서 떠와 뱃전을 스치고 뒤로
   const k=cl((t-.8)/7.5,0,1),x=c.x+170-k*400,y=surf(x,t,a)+5.5,rot=Math.sin(t*.7)*4-6+k*14;
   const f=el.querySelector('.lv-fork');f.setAttribute('transform','translate('+f1(x)+' '+f1(y)+') rotate('+f1(rot)+') scale(.9)');f.style.opacity=(k<=0||k>=1?0:Math.min(1,k*8,(1-k)*6)).toFixed(3);
  }
 };

 /* ───────── 21-14 · 옥빛 호수 ─────────
    「물이 옥빛으로 일렁인다. 물 가운데에 문 하나가 덩그러니 놓여 있다. 안쪽에서 어떤 소리가 들려온다.」
    (소리는 그리지 않는다)
    · 물: 옥빛. 우윳빛이 살짝 도는 청록에 옥돌 같은 결이 비친다.
    · 문: 물 한가운데에 문틀째 덩그러니 서 있는 나무 문 하나. 널판·띠장·쇠 경첩·고리 손잡이·열쇠 구멍,
      문틀의 두께, 물에 잠긴 문턱 둘레로 이는 잔물결, 물에 비친 문. */
 THEMES[14]={
  skyTop:'#05090a',skyMid:'#0f1e1e',skyHorizon:'#2a4a46',moon:'#e0f0e8',
  seaTop:'#8cc8b2',seaMid:'#4c8c7c',seaBottom:'#16352f',
  crest:'#eafff4',swell:'#78b8a0',hatch:'#e0fff0',boat:'#040807',rim:'#a8d0c0',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.9,drift:.7
 };
 const DOOR={x:508,y:140,s:1};
 function doorMarkup(){
  let planks='';for(let i=0;i<5;i++)planks+='<path d="M'+f1(-13+i*5.2)+',-58 L'+f1(-13+i*5.2)+',-1" stroke="#3a2210" stroke-width=".5" opacity=".7"/>';
  let grain='';for(let i=0;i<10;i++){const x=-12+R(i)*24;grain+='<path d="M'+f1(x)+','+f1(-56+R(i+20)*10)+' q'+f1(R(i+40)*2-1)+','+f1(14+R(i+60)*20)+' 0,'+f1(30+R(i+80)*14)+'" stroke="#2a1608" stroke-width=".3" fill="none" opacity=".45"/>';}
  return '<path d="M-17,-62 L19,-62 L21,-60 L21,0 L-17,0 Z" fill="#2a1a0c"/>'+                                   // 문틀 뒤 두께
   '<path d="M-17,-62 L17,-62 L17,0 L-17,0 Z" fill="url(#drFrame)"/>'+
   '<path d="M-14,-59 L14,-59 L14,0 L-14,0 Z" fill="url(#drWood)"/>'+planks+grain+
   '<path d="M-14,-46 L14,-46 M-14,-14 L14,-14 M-14,-14 L14,-46" stroke="#4a2c14" stroke-width="2.6"/>'+                // 띠장·버팀목
   '<path d="M-14,-46 L14,-46 M-14,-14 L14,-14" stroke="#9a6a3a" stroke-width=".6" opacity=".6" transform="translate(0 -1)"/>'+
   '<rect x="-15" y="-50" width="7" height="2.4" rx=".6" fill="#3a3a3a"/><rect x="-15" y="-18" width="7" height="2.4" rx=".6" fill="#3a3a3a"/>'+   // 쇠 경첩
   '<circle cx="-12" cy="-48.8" r=".5" fill="#8a8a8a"/><circle cx="-12" cy="-16.8" r=".5" fill="#8a8a8a"/>'+
   '<circle cx="9" cy="-30" r="2.2" fill="#2a2a2a"/><circle class="dr-ring" cx="9" cy="-26.4" r="3" fill="none" stroke="#b89a5a" stroke-width="1.1"/>'+   // 고리 손잡이
   '<path d="M9,-24 L9,-21.6" stroke="#1a1a1a" stroke-width="1"/><path d="M8.6,-21 a.6,.6 0 1 1 .8,0 L9.5,-19.2 L8.5,-19.2 Z" fill="#0a0a0a"/>'+
   '<path d="M-17,-62 L17,-62 L17,0" fill="none" stroke="#c8a070" stroke-width=".6" opacity=".45"/>';
 }
 LAYERS[14]={
  under(th){
   const n=N();let rp='';for(let i=0;i<4;i++)rp+='<ellipse/>';let lap='';for(let i=0;i<3;i++)lap+='<path/>';
   return '<defs>'+
     '<linearGradient id="drWood" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#6a4020"/><stop offset=".5" stop-color="#8a5a30"/><stop offset="1" stop-color="#5a3418"/></linearGradient>'+
     '<linearGradient id="drFrame" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#4a2c14"/><stop offset=".5" stop-color="#6a4224"/><stop offset="1" stop-color="#3a220e"/></linearGradient>'+
     (n?n.pattern('jdVein','jd-vein',{size:256,cell:60,oct:4,rgb:[230,255,244],lo:.62,hi:.9,stretch:[3,1],seed:77},400,80):'')+
     '<linearGradient id="drFade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
     '<mask id="drRefM" maskUnits="userSpaceOnUse" x="0" y="130" width="800" height="70"><rect x="0" y="'+DOOR.y+'" width="800" height="62" fill="url(#drFade)"/></mask>'+
    '</defs>'+
    (n?'<g class="jd-v"><rect x="0" y="128" width="1600" height="80" fill="url(#jdVein)" opacity=".4" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="dr-ref" mask="url(#drRefM)"><g class="dr-refin">'+doorMarkup()+'</g></g>'+
    '<g class="dr" transform="translate('+DOOR.x+' '+DOOR.y+')">'+doorMarkup()+'</g>'+
    '<g class="dr-rp">'+rp+'</g><g class="dr-lap">'+lap+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const v=el.querySelector('.jd-v');if(v)v.setAttribute('transform','translate('+f1(-((t*5)%400))+' 0)');
   const wy=surf(DOOR.x,t,a),dy=wy+8-DOOR.y;      // 문턱이 물에 조금 잠기도록 수면 따라 아주 살짝 들썩
   el.querySelector('.dr').setAttribute('transform','translate('+DOOR.x+' '+f1(DOOR.y+dy*.35)+')');
   el.querySelector('.dr-refin').setAttribute('transform','translate('+f1(DOOR.x+Math.sin(t*1.7)*.8)+' '+f1(DOOR.y+dy*.35+1)+') scale(1 -.8) skewX('+f1(Math.sin(t*1.3)*2)+')');
   el.querySelectorAll('.dr-rp ellipse').forEach((e,i)=>{const ph=((t*.3+i/4)%1),r=20+ph*70;e.setAttribute('cx',DOOR.x);e.setAttribute('cy',f1(DOOR.y+dy*.35+1));e.setAttribute('rx',f1(r));e.setAttribute('ry',f1(r*.14));e.style.opacity=((1-ph)*.5).toFixed(3);});
   el.querySelectorAll('.dr-lap path').forEach((p,i)=>{const y=DOOR.y+dy*.35-.5+i*.8;let d='';for(let s=0;s<=8;s++){const x=DOOR.x-20+s*5;d+=(s?' L':'M')+x+','+f1(y+Math.sin(s*1.3+t*(2+i)+i)*.8);}p.setAttribute('d',d);p.style.opacity=(.7-i*.2).toFixed(2);});
  }
 };

 /* ───────── 21-15 · 물거품 호수 ─────────
    「배 왼쪽의 물은 앞으로, 오른쪽의 물은 뒤로 흐른다. 두 물이 맞닿은 곳에 물거품이 길게 늘어서 있다.」
    · 배는 오른쪽을 보고 있으므로, 배 왼쪽 = 화면 안쪽(먼 물), 배 오른쪽 = 화면 바깥쪽(가까운 물).
    · 먼 물은 앞(오른쪽)으로, 가까운 물은 뒤(왼쪽)로 흐른다. 물결 결과 떠가는 물보라 조각이 서로 반대로 흐른다.
    · 두 물이 맞닿은 선(배 바로 밑을 지나는 선)에 크고 작은 물거품이 길게 늘어서 일렁이고, 작은 거품은 터졌다 다시 생긴다. */
 THEMES[15]={
  skyTop:'#05090b',skyMid:'#0f2024',skyHorizon:'#2c5258',moon:'#e0f4f4',
  seaTop:'#6aa2a8',seaMid:'#356a70',seaBottom:'#0e2a2e',
  crest:'#e8fbfb',swell:'#7ab4b8',hatch:'#e0ffff',boat:'#030708',rim:'#a8d4d4',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.9,drift:.4
 };
 const SEAM=146;
 LAYERS[15]={
  sky(th){return '<defs><linearGradient id="bbFar" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2c5a60"/><stop offset="1" stop-color="#4a8a90"/></linearGradient></defs><rect x="0" y="117" width="800" height="24" fill="url(#bbFar)"/>';},
  under(th){
   let fl='',fx='',b='';for(let i=0;i<10;i++)fl+='<path data-i="'+i+'"/>';for(let i=0;i<40;i++)fx+='<ellipse data-i="'+i+'"/>';
   for(let i=0;i<90;i++)b+='<g class="bb" data-i="'+i+'"><circle class="bb-b"/><path class="bb-h"/></g>';
   return '<defs><radialGradient id="bbFill" cx=".4" cy=".35" r=".7"><stop stop-color="#ffffff" stop-opacity=".55"/><stop offset=".6" stop-color="#d8f4f4" stop-opacity=".22"/><stop offset="1" stop-color="#bfe8ec" stop-opacity=".5"/></radialGradient>'+
    '<linearGradient id="bbSeam" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e8ffff" stop-opacity="0"/><stop offset=".5" stop-color="#e8ffff" stop-opacity=".28"/><stop offset="1" stop-color="#e8ffff" stop-opacity="0"/></linearGradient></defs>'+
    '<g class="bb-flow">'+fl+'</g><g class="bb-fx">'+fx+'</g>'+
    '<path class="bb-seam" fill="url(#bbSeam)"/>'+
    '<g class="bb-foam">'+b+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const seamY=x=>Math.max(surf(x,t,a)+8,SEAM+Math.sin(x*.013+t*.3)*2.2);
   // 흐름 결: 먼 물(위)은 오른쪽으로, 가까운 물(아래)은 왼쪽으로
   el.querySelectorAll('.bb-flow path').forEach(p=>{
    const i=+p.dataset.i,far=i<4,lane=far?i:i-4,dir=far?1:-1,y0=far?122+lane*5:SEAM+8+lane*8,sp=(far?16:22)+lane*3;
    let d='';const off=((t*sp)%60);
    for(let x=-60;x<=860;x+=60){const xs=x+dir*off;d+='M'+f1(xs)+','+f1((far?y0:Math.max(y0,surf(xs,t,a)+4)))+' q'+f1(dir*12)+','+f1(-1.4)+' '+f1(dir*26)+',0 ';}
    p.setAttribute('d',d);p.style.opacity=(far?.3:.38-lane*.04).toFixed(3);
   });
   el.querySelectorAll('.bb-fx ellipse').forEach(e=>{
    const i=+e.dataset.i,far=i<16,dir=far?1:-1,sp=far?18:26,y=far?121+R(i)*16:SEAM+10+R(i)*46,x=((R(i+40)*880+dir*t*sp)%880+880)%880-40;
    e.setAttribute('cx',f1(x));e.setAttribute('cy',f1(far?y:Math.max(y,surf(x,t,a)+5)));e.setAttribute('rx',f1(1.2+R(i+7)*2.6));e.setAttribute('ry',f1(.5+R(i+9)*.6));e.style.opacity=(.35+.3*Math.sin(t*2+i)).toFixed(3);
   });
   // 맞닿은 선의 흰 띠
   let top='',bot='';for(let x=-20;x<=820;x+=20){const y=seamY(x);top+=(top?' L':'M')+x+','+f1(y-5);bot=' L'+x+','+f1(y+5)+bot;}
   el.querySelector('.bb-seam').setAttribute('d',top+bot+'Z');
   // 물거품: 맞닿은 선을 따라 길게, 서로 밀며 일렁이고 작은 것은 터졌다 다시 생김
   el.querySelectorAll('.bb').forEach(g=>{
    const i=+g.dataset.i,per=3+R(i)*5,ph=((t+R(i+3)*per)/per)%1,cyc=Math.floor((t+R(i+3)*per)/per);
    const x=(i/90)*860-30+Math.sin(t*.8+i)*3+(R(cyc*13+i)-.5)*8,y=seamY(x)+(R(i+50)-.5)*5+Math.sin(t*1.7+i*2)*.8;
    const big=R(i+70)<.25,r=(big?2.6:1)+R(i+90)*(big?2.4:1.6),pop=ph>.94?(1-ph)/.06:ph<.06?ph/.06:1;
    const b=g.firstChild,h=g.lastChild;b.setAttribute('cx',f1(x));b.setAttribute('cy',f1(y));b.setAttribute('r',f1(r*(.6+.4*pop)));
    h.setAttribute('d','M'+f1(x-r*.55)+','+f1(y-r*.2)+' A'+f1(r*.6)+','+f1(r*.6)+' 0 0 1 '+f1(x+r*.1)+','+f1(y-r*.62));
    g.style.opacity=pop.toFixed(3);
   });
  }
 };

 const css=
  '.lakefx[data-lake="11"]{background:#2a1c26;border-color:#a8788a}'+
  '.lakefx[data-lake="11"] .lfx-corner{background:linear-gradient(90deg,#2a1a24a0,transparent 22%,transparent 78%,#2a1a24a0),linear-gradient(0deg,#3a2a10aa,transparent 26%,transparent 76%,#2a1a2488)}'+
  '.lakefx[data-lake="11"] .lfx-top{color:#fff0e8}'+
  '.lakefx .sl-seam{fill:none;stroke:#b8a888;stroke-width:.35}'+
  '.lakefx .sl-reef{fill:none;stroke:#8a7858;stroke-width:.45}'+
  '.lakefx .sl-rim{fill:none;stroke:#6a5a3a;stroke-width:.5;stroke-linejoin:round}'+
  '.lakefx .sl-furl{fill:#d8ccb0;stroke:#6a5a3a;stroke-width:.4}'+
  '.lakefx .sl-sheet{fill:none;stroke:#3a3020;stroke-width:.4}'+
  '.lakefx .sl-pen{fill:#c83a3a}'+
  '.lakefx[data-lake="12"]{background:#050b12;border-color:#3e5a74}'+
  '.lakefx[data-lake="12"] .lfx-top{color:#dcecf8}'+
  '.lakefx .wv-rim{stroke:#a8d0e4;stroke-width:1.1;stroke-opacity:.45;stroke-linecap:round}'+
  '.lakefx .wv-lines path{stroke:#6aa0c0;stroke-width:.6;stroke-opacity:.35}'+
  '.lakefx .wv-claws path{fill:#9cc4d8;stroke:#d8ecf6;stroke-width:.5;stroke-opacity:.6}'+
  '.lakefx .wc-f{fill:url(#wcFill)}.lakefx .wc-l{fill:none;stroke:#e4f4ff;stroke-width:.7;stroke-linejoin:round}'+
  '.lakefx[data-lake="13"]{background:#0a0d08;border-color:#5a6a48}'+
  '.lakefx[data-lake="13"] .lfx-top{color:#e8f0d0}'+
  '.lakefx[data-lake="13"] .lfx-crest,.lakefx[data-lake="13"] .lfx-ripples{opacity:.35}'+
  '.lakefx[data-lake="14"]{background:#060c0b;border-color:#4a7a6a}'+
  '.lakefx[data-lake="14"] .lfx-top{color:#e0f4ea}'+
  '.lakefx .dr-rp ellipse{fill:none;stroke:#e0fff0;stroke-width:.8}'+
  '.lakefx .dr-lap path{fill:none;stroke:#f0fff8;stroke-width:.9;stroke-linecap:round}'+
  '.lakefx[data-lake="15"]{background:#050b0c;border-color:#4a7a80}'+
  '.lakefx[data-lake="15"] .lfx-top{color:#e0f8f8}'+
  '.lakefx .bb-flow path{fill:none;stroke:#d8f8f8;stroke-width:1;stroke-linecap:round}'+
  '.lakefx .bb-fx ellipse{fill:#e8ffff}'+
  '.lakefx .bb-b{fill:url(#bbFill);stroke:#f4ffff;stroke-width:.35;stroke-opacity:.8}'+
  '.lakefx .bb-h{fill:none;stroke:#ffffff;stroke-width:.4;stroke-linecap:round}';
 const st=document.createElement('style');st.id='lake-themes-v025d';st.textContent=css;document.head.appendChild(st);
})();

/* Great Lake v0.2.5 · 호수별 진입 장면 테마 (21-16 ~ 21-20)
   진입 묘사에서 구체적인 것만 그린다(소리·숨 막힘처럼 보이지 않는 것은 그리지 않음). */
(function(){
 'use strict';
 const FX=window.GREAT_LAKE_FX;if(!FX||!FX.themes||!FX.layers)return;
 const THEMES=FX.themes,LAYERS=FX.layers,N=()=>window.FxNoise;
 const f1=n=>n.toFixed(1),f2=n=>n.toFixed(2),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=k=>{k=cl(k,0,1);return k*k*(3-2*k);};
 const R=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 const boatTf=c=>'translate('+f2(c.x)+' '+f2(c.y)+') rotate('+f2(c.roll)+') scale('+c.s+')';
 const toWorld=(c,p)=>{const r=c.roll*Math.PI/180;return [c.x+c.s*(p[0]*Math.cos(r)-p[1]*Math.sin(r)),c.y+c.s*(p[0]*Math.sin(r)+p[1]*Math.cos(r))];};

 // 배가 중앙에 도착한 시각(초). 도착 뒤에 일어나야 하는 일은 이 시각부터 센다.
 // (화면이 다시 그려져도 진입 시각은 이어지므로, 진입 연출 길이로 계산한다)
 function arrived(el,c){const A=FX.ENTER_SECONDS||8;return c.t<A?-1:c.t-A;}

 /* ───────── 21-16 · 에메랄드빛 호수 ─────────
    「물이 불투명한 에메랄드빛이다. 긴 머리카락이 물에서 올라와 있다. 발치에 빗이 놓여 있다.」
    · 물: 속이 비치지 않는 짙은 에메랄드빛. 보석처럼 탁한 광택.
    · 머리카락: 배가 중앙에 멈춘 뒤, 배 바로 앞(보는 쪽) 물 밑에 검은 그늘이 번지고 젖은 머리카락 몇 타래가
      물을 뚫고 올라와 뱃전을 타고 넘어 갑판 위에 걸쳐진다. 젖어서 타래로 뭉치고, 물이 뚝뚝 떨어진다.
      물 밑의 것은 보이지 않는다(머리카락만).
    · 빗: 배 위, 선원의 발치(갑판)에 빗 하나가 놓여 있다. */
 THEMES[16]={
  skyTop:'#040806',skyMid:'#0c1a14',skyHorizon:'#24402f',moon:'#d0f0dc',
  seaTop:'#2f8a64',seaMid:'#155a3e',seaBottom:'#06241a',
  crest:'#bff0d4',swell:'#3a9a72',hatch:'#d8ffe8',boat:'#030605',rim:'#9cc8b0',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.9,drift:.6
 };
 // 젖은 머리카락 타래: [물에서 나오는 x(배 기준), 갑판 위 끝 x, 가닥 수, 늦음(초), 굵기]
 // [뱃전에 걸치는 x(배 기준), 타래 너비, 가닥 수, 늦음(초), 갑판 위로 넘어가는 거리]
 const LOCKS=[[-36,10,18,.9,9],[-23,12,22,.2,12],[-10,13,24,0,14],[3,11,22,.45,10],[15,9,16,.7,7],[27,7,12,1.1,5]];
 let HS=[];LOCKS.forEach((L,li)=>{for(let j=0;j<L[2];j++)HS.push({li,j,n:L[2]});});
 LAYERS[16]={
  under(th){
   const n=N();let fl='';for(let i=0;i<44;i++)fl+='<path data-i="'+i+'"/>';
   return '<defs>'+(n?n.pattern('emStone','em-stone',{size:256,cell:34,oct:4,rgb:[200,255,226],lo:.55,hi:.92,stretch:[2.2,1],seed:61},260,70):'')+
    '<radialGradient id="emShade"><stop stop-color="#020806" stop-opacity=".85"/><stop offset=".6" stop-color="#03120c" stop-opacity=".45"/><stop offset="1" stop-color="#062a1c" stop-opacity="0"/></radialGradient></defs>'+
    (n?'<g class="em-v"><rect x="0" y="126" width="1600" height="80" fill="url(#emStone)" opacity=".28" clip-path="url(#lfxBelow)"/></g>':'')+
    '<ellipse class="em-shade" fill="url(#emShade)"/>'+
    '<g class="em-float">'+fl+'</g>';
  },
  surface(th){
   let h='';HS.forEach((S,i)=>h+='<path data-i="'+i+'" pathLength="100"/>');
   let hl='';LOCKS.forEach((L,i)=>hl+='<path class="em-wet" data-l="'+i+'" pathLength="100"/>');
   let dr='';for(let i=0;i<10;i++)dr+='<ellipse/>';
   return '<g class="em-ring-g"><ellipse class="em-ring"/><ellipse class="em-ring b"/><ellipse class="em-ring c"/></g>'+
    '<g clip-path="url(#lfxAbove)"><g class="em-hair-g"><g class="em-hair">'+h+'</g><g class="em-wets">'+hl+'</g></g></g>'+   // 물빛이 불투명해 물속 부분은 보이지 않음
    '<g class="em-drips">'+dr+'</g>'+
    '<g class="em-comb"><path d="M-4.6,-1.4 L4.6,-1.4 Q5.2,-1.4 5.2,-.8 L5.2,0 L-5.2,0 L-5.2,-.8 Q-5.2,-1.4 -4.6,-1.4 Z" fill="#e8dcc0"/>'+
     '<path d="M-4.4,0 L-4.4,1.6 M-3.4,0 L-3.4,1.6 M-2.4,0 L-2.4,1.6 M-1.4,0 L-1.4,1.6 M-.4,0 L-.4,1.6 M.6,0 L.6,1.6 M1.6,0 L1.6,1.6 M2.6,0 L2.6,1.6 M3.6,0 L3.6,1.6 M4.5,0 L4.5,1.6" stroke="#d8caa8" stroke-width=".42"/>'+
     '<path d="M-4.2,-1 L4,-1" stroke="#fffaf0" stroke-width=".35" opacity=".8"/><circle class="em-glint" cx="2.6" cy="-1.1" r="1.2" fill="#fffbe8"/></g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const v=el.querySelector('.em-v');if(v)v.setAttribute('transform','translate('+f1(-((t*3)%260))+' 0)');
   const ta=arrived(el,c);                       // 도착 뒤 지난 시간(도착 전엔 -1)
   const rise=ta<0?0:sm((ta-.8)/1.6);           // 물 밑 그늘 · 물결
   // 물 밑 그늘과 수면 고리: 배 바로 앞(보는 쪽) 물
   const w0=toWorld(c,[-4,10]);
   const sh=el.querySelector('.em-shade');sh.setAttribute('cx',f1(w0[0]));sh.setAttribute('cy',f1(surf(w0[0],t,a)+9));sh.setAttribute('rx',f1(70*rise));sh.setAttribute('ry',f1(9*rise));sh.style.opacity=f2(rise);
   el.querySelectorAll('.em-ring').forEach((e,k)=>{const ph=((Math.max(0,ta)*.4+k/3)%1);e.setAttribute('cx',f1(w0[0]+(k-1)*18));e.setAttribute('cy',f1(surf(w0[0],t,a)+7));e.setAttribute('rx',f1(10+ph*46));e.setAttribute('ry',f1(1.6+ph*4));e.style.opacity=(rise*(1-ph)*.22).toFixed(3);});
   // 머리카락: 배 좌표계(배와 함께 흔들림)
   const hg=el.querySelector('.em-hair-g');hg.setAttribute('transform',boatTf(c));
   const ends=[];
   el.querySelectorAll('.em-hair path').forEach(p=>{
    const S=HS[+p.dataset.i],L=LOCKS[S.li],u=S.n>1?S.j/(S.n-1)-.5:0,seed=R(S.li*31+S.j),seed2=R(S.li*17+S.j*3+5);
    const g=ta<0?0:sm((ta-1.2-L[3]-seed*.3)/2.6);      // 물에서 나와 뱃전을 타고 올라 갑판 위로 넘어가며 자라남
    if(g<=0){p.style.opacity='0';return;}
    // 뱃전 위는 한 타래로 모이고, 아래(물 쪽)로 갈수록 갈라져 퍼진다. 갑판 위로 넘어간 끝은 조금씩 흩어진다
    const top=L[0]+u*L[1]*.55,ph=seed*6.28,wav=.5+seed2*.7,pts=[];
    const N2=16;
    for(let k=0;k<=N2;k++){const q=k/N2;let x,y;
     if(q<.25){const r=q/.25;y=17-r*10;x=top+u*L[1]*(1.5-r*.6)+Math.sin(t*.8+ph+r*3)*1.2*(1-r);}                 // 물속에서 올라옴(아래쪽은 퍼짐)
     else if(q<.72){const r=(q-.25)/.47;y=7-r*15.6;x=top+u*L[1]*(.9-r*.9)+Math.sin(y*.55+ph)*wav*(1-r*.6);}         // 뱃전을 타고 오름(물결치는 젖은 머리)
     else{const r=(q-.72)/.28;y=-8.8-Math.sin(Math.min(1,r*1.6)*Math.PI*.5)*(2.2+L[1]*.14)*(1-r*r)-(1-r)*.4+r*.5;x=top-r*L[4]*(.6+seed*.7)+u*r*4+Math.sin(r*5+ph)*.6;}          // 뱃전을 넘어 갑판 위에 걸쳐짐
     pts.push(f1(x)+','+f1(y));}
    p.setAttribute('d','M'+pts.join(' L'));
    p.style.strokeDasharray=f1(g*100)+' 200';
    const hl=(S.j%4===0)||(seed2>.8);
    p.style.stroke=hl?(seed>.5?'#728a78':'#56685a'):(S.j%3===0?'#2c362e':'#151b17');p.style.opacity=(hl?.9:.95).toFixed(2);
    p.style.strokeWidth=(hl?.32:.34+seed*.3).toFixed(2);
    if(S.j===Math.floor(S.n/2))ends[S.li]={cx:top,cy:-9.6,g};
   });
   // 젖은 윤: 타래마다 한 줄의 밝은 결
   el.querySelectorAll('.em-wet').forEach(p=>{const li=+p.dataset.l,L=LOCKS[li],E=ends[li];if(!E){p.style.opacity='0';return;}
    p.setAttribute('d','M'+f1(E.cx+.8)+',7 C'+f1(E.cx+1.6)+',2 '+f1(E.cx-.4)+',-3 '+f1(E.cx+.4)+','+f1(E.cy+.6)+' Q'+f1(E.cx-1)+','+f1(E.cy-.6)+' '+f1(E.cx-L[4]*.6)+',-8.8');
    p.style.strokeDasharray=f1(E.g*100)+' 200';p.style.opacity=(.55*E.g).toFixed(2);});
   // 물에 떠서 흩어진 가닥(물 밑의 타래에서 이어짐)
   el.querySelectorAll('.em-float path').forEach(p=>{
    // 뱃전 아래 물에서 수면을 따라 펼쳐진 가닥: 배 쪽에서 보는 쪽(화면 아래)으로, 좌우로 퍼짐
    const i=+p.dataset.i,seed=R(i+90),L=LOCKS[i%LOCKS.length],g0=ta<0?0:sm((ta-1.4-L[3])/2.4);if(g0<=0){p.style.opacity='0';return;}
    const o=toWorld(c,[L[0]+(seed-.5)*L[1]*1.4,6]),side=(seed-.5)*2,Ln=(6+seed*14)*g0;let d='';
    for(let s2=0;s2<=9;s2++){const k=s2/9,xx=o[0]+side*Ln*k*1.3+Math.sin(t*.7+i+k*5)*(1+2*k),yy=surf(o[0],t,a)+2+k*Ln*.45+Math.sin(k*3+i)*1.2*k+Math.sin(t*.8+i*2+k*7)*.4;d+=(s2?' L':'M')+f1(xx)+','+f1(yy);}
    p.setAttribute('d',d);p.style.opacity=(g0*.7).toFixed(3);p.style.strokeWidth=(.25+seed*.4).toFixed(2);p.style.stroke=i%5===0?'#3a4a3e':'#0e1310';
   });
   // 머리카락에서 떨어지는 물방울
   el.querySelectorAll('.em-drips ellipse').forEach((e,i)=>{
    const L=LOCKS[i%LOCKS.length],E=ends[i%LOCKS.length];if(!E||E.g<.6){e.style.opacity='0';return;}
    const per=1.1+(i%4)*.35,ph=((t+i*.53)/per)%1,p0=toWorld(c,[L[0]+((i*7)%5-2)*L[1]*.15,3]);
    const y=p0[1]+ph*ph*22,yw=surf(p0[0],t,a)+3;e.setAttribute('cx',f1(p0[0]));e.setAttribute('cy',f1(Math.min(y,yw)));e.setAttribute('rx','.45');e.setAttribute('ry',f1(.6+ph*.5));
    e.style.opacity=(y<yw?.75:0).toFixed(2);
   });
   // 빗: 선원의 발치(갑판 위)
   const cb=el.querySelector('.em-comb');cb.setAttribute('transform',boatTf(c)+' translate(16.5 -9.4) rotate(-6)');cb.style.opacity=(ta<0?0:sm((ta-.3)/1.2)).toFixed(2);   // 배가 멈춘 뒤 어느새 발치에
   el.querySelector('.em-glint').style.opacity=(.35+.55*Math.pow(Math.max(0,Math.sin(t*1.3)),6)).toFixed(3);
  }
 };

 /* ───────── 21-17 · 쪽빛 호수 ─────────
    「물이 쪽빛이다. 물 위로 종소리가 울린다. 어디서 울리는지는 알 수 없다.」
    · 그리는 것: 쪽빛 물뿐(종소리는 보이지 않는 것이라 그리지 않는다).
    · 쪽물 들인 천처럼 짙고 옅은 쪽빛이 결을 이루며 천천히 번지고, 수면에 푸른 윤이 흐른다. */
 THEMES[17]={
  skyTop:'#03050c',skyMid:'#0a1228',skyHorizon:'#22345e',moon:'#d8e4ff',
  seaTop:'#3e5ea8',seaMid:'#1a2c66',seaBottom:'#070c26',
  crest:'#d4e2ff',swell:'#4a6ab8',hatch:'#e0eaff',boat:'#03040a',rim:'#a8b8e0',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.95,drift:.8
 };
 LAYERS[17]={
  under(th){
   const n=N();let sh='';for(let i=0;i<8;i++)sh+='<path/>';
   return '<defs>'+
    (n?n.pattern('jkDye','jk-dye',{size:256,cell:64,oct:4,rgb:[150,180,255],lo:.5,hi:.95,stretch:[4,1],seed:83},420,70):'')+
    (n?n.pattern('jkDeep','jk-deep',{size:256,cell:48,oct:3,rgb:[6,10,40],lo:.45,hi:.9,stretch:[3,1],seed:17},360,60):'')+
    '</defs>'+
    (n?'<g class="jk-a"><rect x="0" y="126" width="1600" height="80" fill="url(#jkDye)" opacity=".32" clip-path="url(#lfxBelow)"/></g>'+
       '<g class="jk-b"><rect x="0" y="126" width="1600" height="80" fill="url(#jkDeep)" opacity=".55" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="jk-sheen">'+sh+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const A=el.querySelector('.jk-a'),B=el.querySelector('.jk-b');
   if(A)A.setAttribute('transform','translate('+f1(-((t*6)%420))+' 0)');if(B)B.setAttribute('transform','translate('+f1(-360+((t*4)%360))+' 0)');
   el.querySelectorAll('.jk-sheen path').forEach((p,i)=>{
    const per=5+i%3,ph=((t+i*1.3)/per)%1,cyc=Math.floor((t+i*1.3)/per),x=120+((cyc*173+i*211)%560)+ph*20,y=surf(x,t,a)+3+(i%4)*9,w=14+(i%3)*10;
    let d='',e='';for(let s=0;s<=6;s++){const xx=x-w+s*w/3,yy=surf(xx,t,a)+3+(i%4)*9;d+=(s?' L':'M')+f1(xx)+','+f1(yy);e=' L'+f1(xx)+','+f1(yy+1.2)+e;}
    p.setAttribute('d',d+e+'Z');p.style.opacity=(Math.sin(Math.PI*ph)*.5).toFixed(3);
   });
  }
 };

 /* ───────── 21-18 · 푸른 호수 ─────────
    「물이 푸르게 바뀌었다. 배 밑으로 푸른 것이 지나간다. 한참을 보아도 끝이 없다. 전에 본 것과 닮았다.」
    · 21-01 붉은 호수의 '배 밑을 끝없이 지나가는 것'과 같은 모습을 푸른빛으로(전에 본 것과 닮음).
      이번에는 반대 방향(왼쪽 → 오른쪽)으로 흘러간다. */
 THEMES[18]={
  skyTop:'#04060c',skyMid:'#091428',skyHorizon:'#14325a',moon:'#8fb0d8',
  seaTop:'#1c4a86',seaMid:'#0a2448',seaBottom:'#030a18',
  crest:'#aed0f3',swell:'#5a8ad0',hatch:'#c9e4ff',boat:'#030508',rim:'#a3b8d7',
  lamp:'#ffb04a',lampCore:'#ffe0a0',bob:1.15,drift:.9
 };
 function toBlue(str){   // 붉은 계열 색을 푸른 계열로(밝기·채도는 그대로)
  return str.replace(/#([0-9a-fA-F]{6})\b/g,(m,h)=>{
   let r=parseInt(h.slice(0,2),16)/255,g=parseInt(h.slice(2,4),16)/255,b=parseInt(h.slice(4,6),16)/255;
   const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let hh=0,s=0;
   if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4);hh*=60;}
   if(!(hh>=320||hh<=30)||s<.12)return m;
   const H=214/360,q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};
   return '#'+[f(H+1/3),f(H),f(H-1/3)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');
  });
 }
 const L1=LAYERS[1];
 if(L1)LAYERS[18]={
  sky:th=>toBlue(L1.sky(th)),
  under:th=>toBlue(L1.under(th)).replace('<g class="rl-beast">','<g class="rl-beast" transform="translate(800 0) scale(-1 1)">'),
  surface:th=>toBlue(L1.surface(th)),
  paint:(el,c)=>L1.paint(el,c)
 };

 /* ───────── 21-19 · 귤빛 호수 ─────────
    「물이 귤빛이다. 어느새 눈앞에 돌멩이 하나와 접힌 종이 한 장, 녹슨 가위가 나란히 놓여 있다.
      아무도 올려놓지 않았다. 그중 하나가 우리 쪽으로 조금 밀려난다.」
    · 물: 귤빛. 따뜻한 주황 물에 껍질 같은 잔 광택.
    · 배가 멈춘 뒤, 뱃전(선원 앞, 뱃머리 쪽 갑판)에 어느새 돌멩이·접힌 종이·녹슨 가위가 나란히 놓여 있고,
      잠시 뒤 그중 하나(매번 무작위)가 선원 쪽으로 조금 밀려난다. */
 THEMES[19]={
  skyTop:'#0c0604',skyMid:'#2a140a',skyHorizon:'#6a3618',moon:'#ffe0b8',
  seaTop:'#e8944a',seaMid:'#b0581e',seaBottom:'#3a1606',
  crest:'#ffe2b8',swell:'#d87a34',hatch:'#fff0d8',boat:'#0a0503',rim:'#e0b080',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.95,drift:.8
 };
 const RPS='<g class="rp-items">'+
  '<g class="rp-i" data-k="0"><ellipse cx="0" cy="-1.5" rx="2.5" ry="1.7" fill="url(#rpStone)"/><ellipse cx="-.7" cy="-2.2" rx=".9" ry=".4" fill="#e8e4dc" opacity=".55"/></g>'+
  '<g class="rp-i" data-k="1"><path d="M-2.6,0 L-2.2,-2.6 L2.4,-2.9 L2.7,0 Z" fill="#f4f0e4"/><path d="M-2.2,-2.6 L.2,-1.5 L2.4,-2.9" fill="none" stroke="#c8c0a8" stroke-width=".3"/><path d="M-2.6,0 L.2,-1.5 L2.7,0" fill="#e0dac8"/></g>'+
  '<g class="rp-i" data-k="2"><path d="M-3.4,-.6 L2.8,-1.4 L3.2,-.9 Z M-3.4,-1.6 L2.8,-.4 L3,-.9 Z" fill="#8a4a24"/><path d="M-1,-1.1 L2.8,-1.3" stroke="#c88a5a" stroke-width=".25"/>'+
   '<circle cx="-4.4" cy="-.3" r="1.1" fill="none" stroke="#6a3418" stroke-width=".55"/><circle cx="-4.4" cy="-1.9" r="1.1" fill="none" stroke="#6a3418" stroke-width=".55"/><circle cx="-.4" cy="-1.05" r=".35" fill="#3a1a08"/></g>'+
 '</g>';
 LAYERS[19]={
  under(th){
   const n=N();let sh='';for(let i=0;i<10;i++)sh+='<ellipse/>';
   return '<defs>'+(n?n.pattern('gjPeel','gj-peel',{size:128,cell:6,oct:2,rgb:[255,226,180],lo:.62,hi:.95,seed:29},40,40):'')+
    '<radialGradient id="rpStone" cx=".4" cy=".35" r=".7"><stop stop-color="#a8a49c"/><stop offset=".6" stop-color="#6a665e"/><stop offset="1" stop-color="#3a3832"/></radialGradient></defs>'+
    (n?'<g class="gj-v"><rect x="0" y="126" width="1000" height="80" fill="url(#gjPeel)" opacity=".18" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="gj-sheen">'+sh+'</g>';
  },
  surface(th){return '<g class="rp-g">'+RPS+'</g>';},
  paint(el,c){
   const {t,a,surf}=c;
   const v=el.querySelector('.gj-v');if(v)v.setAttribute('transform','translate('+f1(-((t*4)%200))+' 0)');
   el.querySelectorAll('.gj-sheen ellipse').forEach((e,i)=>{const per=2.4+(i%3)*.7,ph=((t+i*.6)/per)%1,cyc=Math.floor((t+i*.6)/per),x=130+((cyc*157+i*199)%560);
    e.setAttribute('cx',f1(x));e.setAttribute('cy',f1(surf(x,t,a)+2+(i%4)*8));e.setAttribute('rx',f1(4+Math.sin(Math.PI*ph)*10));e.setAttribute('ry','1');e.style.opacity=(Math.sin(Math.PI*ph)*.55).toFixed(3);});
   // 뱃전의 세 물건: 배가 멈춘 뒤 하나가 선원 쪽으로 조금 밀려남
   const g=el.querySelector('.rp-g');g.setAttribute('transform',boatTf(c));
   const rk=(typeof state!=='undefined'?state.voyage+':'+state.current+':'+(state.visited||[]).length:'');if(FX._rpKey!==rk){FX._rpKey=rk;FX._rpk=Math.floor(Math.random()*3);}el._rpk=FX._rpk;
   const ta=arrived(el,c),show=ta<0?0:sm((ta-.2)/1.4),push=ta<0?0:sm((ta-3)/1.2);   // 배가 멈춘 뒤 '어느새' 놓여 있고, 잠시 뒤 하나가 밀려남
   g.style.opacity=show.toFixed(2);
   el.querySelectorAll('.rp-i').forEach(it=>{const k=+it.dataset.k,x=34+k*5.4-(k===el._rpk?push*3:0),y=x<38?-8.1:-8.1-Math.pow((x-38)/17,2)*9,wob=k===el._rpk&&push>0&&push<1?Math.sin(t*30)*.15:0;
    it.setAttribute('transform','translate('+f1(x)+' '+f1(y+wob)+') scale(1.5)');});
  }
 };

 /* ───────── 21-20 · 덮는 호수 ─────────
    「배 앞쪽이 뿌옇다. 수면에서 어떤 것이 올라와 뱃전을 덮는다. 숨을 내쉬기가 힘들어진다.」
    · 배 앞쪽: 뿌연 흰 기운이 뱃머리 앞을 가린다.
    · 어떤 것: 배가 멈춘 뒤, 수면에서 희뿌연 막 같은 것이 올라와 뱃전을 넘어 배를 덮어 간다(정체는 드러내지 않음).
      가장자리는 물결치듯 기어오르며 점점 높이 덮인다.
    · (숨이 막히는 느낌은 그리지 않음) */
 THEMES[20]={
  skyTop:'#08090a',skyMid:'#1e2221',skyHorizon:'#4a514e',moon:'#e8ece8',
  seaTop:'#8c9692',seaMid:'#4a5250',seaBottom:'#141816',
  crest:'#e8eeea',swell:'#7a8480',hatch:'#e8eeea',boat:'#050606',rim:'#a8b0ac',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.75,drift:.5
 };
 LAYERS[20]={
  under(th){
   const n=N();
   return '<defs>'+(n?n.pattern('cvFog','cv-fog',{size:256,cell:90,oct:4,rgb:[236,240,238],lo:.3,hi:.9,stretch:[3,1],seed:43},600,140):'')+
    '<linearGradient id="cvFade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".45" stop-color="#000"/><stop offset=".7" stop-color="#fff"/><stop offset="1" stop-color="#fff"/></linearGradient>'+
    '<mask id="cvMask" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="200"><rect width="800" height="200" fill="url(#cvFade)"/></mask></defs>'+
    (n?'<g mask="url(#cvMask)"><g class="cv-fog"><rect x="0" y="30" width="1200" height="170" fill="url(#cvFog)" opacity=".85"/></g></g>':'')+
    '<rect x="0" y="0" width="800" height="200" fill="#e8ece8" opacity=".18" mask="url(#cvMask)"/>';
  },
  surface(th){
   const n=N();
   return '<defs><linearGradient id="cvSheet" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f2f4f2" stop-opacity=".82"/><stop offset=".5" stop-color="#cdd3ce" stop-opacity=".62"/><stop offset="1" stop-color="#8a928e" stop-opacity=".2"/></linearGradient>'+
    (n?n.pattern('cvTex','cv-tex',{size:128,cell:9,oct:3,rgb:[120,128,124],lo:.5,hi:.9,seed:12},40,40):'')+'</defs>'+
    '<g class="cv-g"><path class="cv-sheet" fill="url(#cvSheet)"/>'+(n?'<path class="cv-tex" fill="url(#cvTex)" opacity=".3"/>':'')+'<path class="cv-rim"/><g class="cv-drip"><path/><path/><path/><path/><path/></g></g>'+
    '<ellipse class="cv-ring"/><ellipse class="cv-ring b"/>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const fg=el.querySelector('.cv-fog');if(fg)fg.setAttribute('transform','translate('+f1(-((t*5)%600))+' '+f1(Math.sin(t*.2)*3)+')');
   // 덮어 오는 것: 배 좌표계에서 물(아래)부터 뱃전 위로 기어오름
   const g=el.querySelector('.cv-g');g.setAttribute('transform',boatTf(c));
   const ta=arrived(el,c),k=ta<0?0:sm((ta-.6)/6);   // 배가 멈춘 뒤에야 물에서 올라와 덮기 시작
   const env=x=>Math.pow(Math.max(0,Math.sin(Math.PI*(x+64)/132)),.7);   // 가운데는 높이, 양끝은 물에 붙음
   const top=(x,ph)=>{const wv=Math.sin(x*.16+t*1.4+ph)*1.8+Math.sin(x*.063-t*.8+ph*2)*2.4+Math.sin(x*.41+t*2.3+ph)*.6;return 9-(env(x)*(2+k*22))+wv*env(x)*(.3+.7*k);};
   const shape=ph=>{let up='';for(let x=-64;x<=68;x+=3){up+=(up?' L':'M')+x+','+f1(top(x,ph));}return up;};
   const up=shape(0),up2=shape(2.1);
   const sheet=up+' L68,9 Q2,15 -64,9 Z';
   el.querySelector('.cv-sheet').setAttribute('d',sheet);const tx=el.querySelector('.cv-tex');if(tx)tx.setAttribute('d',up2+' L68,9 Q2,15 -64,9 Z');
   el.querySelector('.cv-rim').setAttribute('d',up);
   el.querySelectorAll('.cv-drip path').forEach((p,i)=>{const x=-40+i*20+Math.sin(t*.5+i)*3,y=top(x,0),L=2+3*(.5+.5*Math.sin(t*1.2+i*1.7));p.setAttribute('d','M'+f1(x-1.2)+','+f1(y)+' Q'+f1(x)+','+f1(y+L*1.6)+' '+f1(x+1.2)+','+f1(y));});
   g.style.opacity=(ta<0?0:sm((ta-.2)/1.4)).toFixed(3);
   el.querySelectorAll('.cv-ring').forEach((e,i)=>{const ph=((t*.3+i*.5)%1),p=toWorld(c,[2,8]);e.setAttribute('cx',f1(p[0]));e.setAttribute('cy',f1(surf(p[0],t,a)+3));e.setAttribute('rx',f1(60+ph*60));e.setAttribute('ry',f1(4+ph*5));e.style.opacity=((1-ph)*.4*k).toFixed(3);});
  }
 };

 const css=
  '.lakefx[data-lake="16"]{background:#040806;border-color:#3a6a52}.lakefx[data-lake="16"] .lfx-top{color:#d8f4e4}'+
  '.lakefx .em-hair path,.lakefx .em-float path{fill:none;stroke:#120e0c;stroke-linecap:round;stroke-linejoin:round}'+
  '.lakefx .em-float path{stroke:#1a1410}'+
  '.lakefx .em-wet{fill:none;stroke:#bfe8d0;stroke-width:.35;stroke-linecap:round}'+
  '.lakefx .em-drips ellipse{fill:#d8fbe8}'+
  '.lakefx .em-ring{fill:none;stroke:#c8f4dc;stroke-width:.7}'+
  '.lakefx[data-lake="17"]{background:#04060e;border-color:#3e5288}.lakefx[data-lake="17"] .lfx-top{color:#dce6ff}'+
  '.lakefx .jk-sheen path{fill:#cfdcff}'+
  '.lakefx[data-lake="18"]{background:#04070c;border-color:#3a5a80;box-shadow:inset 0 0 65px #02050a,0 8px 30px #0008}'+
  '.lakefx[data-lake="18"] .lfx-horizon{stroke:#85b0e0;stroke-opacity:.22}'+
  '.lakefx[data-lake="18"] .lfx-mist rect{fill:#a0c0e3;opacity:.07}'+
  '.lakefx[data-lake="18"] .lfx-corner{background:linear-gradient(90deg,#040812b8,transparent 22%,transparent 78%,#040812b8),linear-gradient(0deg,#03060cdd,transparent 26%,transparent 76%,#050a10aa)}'+
  '.lakefx[data-lake="18"] .lfx-vignette{box-shadow:inset 0 0 70px 16px #03060d}'+
  '.lakefx[data-lake="18"] .lfx-top{color:#c8dcf0}'+
  '.lakefx[data-lake="18"] .rl-shadow{fill:#030a14}'+
  '.lakefx[data-lake="18"] .rl-scales{stroke:#96c0ff}'+
  '.lakefx[data-lake="18"] .rl-ridge{stroke:#04112c}'+
  '.lakefx[data-lake="18"] .rl-belly{stroke:#a4ccff}'+
  '.lakefx[data-lake="18"] .rl-fins{stroke:#70a6f0}'+
  '.lakefx[data-lake="18"] .rl-fin-rays{stroke:#94c0ff}'+
  '.lakefx[data-lake="18"] .rl-swell{stroke:#9cc4f1}'+
  '.lakefx[data-lake="18"] .rl-bubbles circle{fill:#cce0ff;stroke:#c4dcff}'+
  '.lakefx[data-lake="18"] .rl-pops ellipse{stroke:#c4dcff}'+
  '.lakefx[data-lake="19"]{background:#0e0704;border-color:#8a5a34}.lakefx[data-lake="19"] .lfx-top{color:#ffe8d0}'+
  '.lakefx .gj-sheen ellipse{fill:#fff2d8}'+
  '.lakefx[data-lake="20"]{background:#0a0b0b;border-color:#5a625e}.lakefx[data-lake="20"] .lfx-top{color:#e8ece8}'+
  '.lakefx .cv-rim{fill:none;stroke:#ffffff;stroke-width:.9;stroke-opacity:.7;stroke-linejoin:round}'+
  '.lakefx .cv-drip path{fill:#e8ece8;opacity:.75}'+
  '.lakefx .cv-ring{fill:none;stroke:#e8ece8;stroke-width:.8}';
 const st=document.createElement('style');st.id='lake-themes-v025e';st.textContent=css;document.head.appendChild(st);
})();

/* Great Lake v0.2.5 · 호수별 진입 장면 테마 (21-21 ~ 21-25)
   진입 묘사에서 구체적인 것만 그린다(소리처럼 보이지 않는 것은 그리지 않음).
   배가 도착한 뒤에야 있어야 할 것은 도착한 뒤에 나타낸다. */
(function(){
 'use strict';
 const FX=window.GREAT_LAKE_FX;if(!FX||!FX.themes||!FX.layers)return;
 const THEMES=FX.themes,LAYERS=FX.layers,N=()=>window.FxNoise;
 const f1=n=>n.toFixed(1),f2=n=>n.toFixed(2),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=k=>{k=cl(k,0,1);return k*k*(3-2*k);};
 const R=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 const boatTf=c=>'translate('+f2(c.x)+' '+f2(c.y)+') rotate('+f2(c.roll)+') scale('+c.s+')';
 const arrived=c=>{const A=FX.ENTER_SECONDS||8;return c.t<A?-1:c.t-A;};
 const HULL='M-50,-11 L-44,-8 L38,-8 Q47,-9 55,-17 L52,-9 Q47,3 33,6 L-34,6 Q-46,4 -50,-11 Z';

 /* ───────── 21-21 · 그림자 호수 ─────────
    「물 위에 배 그림자가 또렷하다. 그림자 속에 사람 그림자들이 나란히 앉아 있다.」
    · 높이 뜬 흐린 달빛에 배 그림자가 물 위에 또렷하게 눕는다(일렁이는 물 그림이 아니라 테두리가 선명한 그림자).
    · 그림자 속에는 배 위에 없는 사람 그림자들이 나란히 앉아 있다. 배 위의 선원은 서 있지만, 그림자 속 사람들은 앉아 있다.
    · 그림자는 배를 그대로 따라 움직인다. */
 THEMES[21]={
  skyTop:'#06090b',skyMid:'#141d21',skyHorizon:'#33454c',moon:'#e6eef0',
  seaTop:'#6a7e86',seaMid:'#3e5056',seaBottom:'#141c20',
  crest:'#dbe8ec',swell:'#7a9098',hatch:'#e4f0f2',boat:'#050708',rim:'#a8bcc2',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.85,drift:.7
 };
 function seated(x){   // 앉은 사람 그림자(배 기준, 원점은 엉덩이): 굽은 등 · 어깨 · 목 · 머리 · 접은 무릎
  return 'M'+f1(x-2.8)+',0 C'+f1(x-3.4)+',-3 '+f1(x-3.2)+',-6.6 '+f1(x-2.2)+',-8.4 Q'+f1(x-1.2)+',-9.6 '+f1(x+.4)+',-9.4 L'+f1(x+.6)+',-10.2 '+
   'C'+f1(x-1.6)+',-10.6 '+f1(x-1.8)+',-13.8 '+f1(x+.4)+',-14 C'+f1(x+2.6)+',-14 '+f1(x+2.8)+',-10.8 '+f1(x+1.2)+',-10.2 L'+f1(x+1.4)+',-9.4 '+
   'Q'+f1(x+2.8)+',-9 '+f1(x+3)+',-7 L'+f1(x+3.2)+',-3.4 L'+f1(x+5.6)+',-4.2 L'+f1(x+6.2)+',-.4 L'+f1(x+5.2)+',0 Z';
 }
 const SEAT=[-36,-26,-16,10,20];
 LAYERS[21]={
  sky(th){return '<defs><radialGradient id="sdMoon"><stop stop-color="#f4f8f8" stop-opacity=".95"/><stop offset=".25" stop-color="#e6eef0" stop-opacity=".25"/><stop offset="1" stop-color="#e6eef0" stop-opacity="0"/></radialGradient></defs>'+
   '<circle cx="470" cy="18" r="70" fill="url(#sdMoon)"/><circle cx="470" cy="18" r="7.5" fill="#f6fafa"/>';},
  under(th){
   let fig='';SEAT.forEach(x=>fig+='<path d="'+seated(x)+'" transform="translate(0 -8) scale(1.12)"/>');
   return '<defs><linearGradient id="sdShadow" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0b1215" stop-opacity=".92"/><stop offset="1" stop-color="#0b1215" stop-opacity=".7"/></linearGradient></defs>'+
    '<g class="sd-g"><g class="sd-shadow" fill="url(#sdShadow)">'+
     '<path d="'+HULL+'"/><path d="M-3,-17 L-3,-53 L-1.4,-53 L-1.4,-17 Z"/><rect x="-14" y="-17" width="22" height="9"/>'+
     '<path d="M45,-8 L45,-25 L52,-25 L52,-21 L50.4,-21 L50.4,-23.4 L46.6,-23.4 L46.6,-8 Z"/>'+fig+'</g>'+
     '<path class="sd-rim" d="'+HULL+'"/></g>'+
    '<g class="sd-lap"><path/><path/><path/></g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   // 그림자: 배 바로 앞(보는 쪽) 수면에 눕혀 비친 모양. 물결 따라 아주 살짝만 일그러짐(또렷함 유지)
   const sy=surf(c.x,t,a)+3,sk=Math.sin(t*.7)*2;
   el.querySelector('.sd-g').setAttribute('transform','translate('+f2(c.x+4)+' '+f2(sy+1)+') rotate('+f2(-c.roll*.6)+') skewX('+f2(-9+sk*.5)+') scale('+f2(c.s*1.04)+' '+f2(-c.s*.86)+')');
   el.querySelectorAll('.sd-lap path').forEach((p,i)=>{let d='';const y0=sy+2+i*5;for(let x=c.x-60;x<=c.x+70;x+=6)d+=(d?' L':'M')+f1(x)+','+f1(y0+Math.sin(x*.12+t*1.4+i)*.5);p.setAttribute('d',d);p.style.opacity=(.22-i*.05).toFixed(2);});
  }
 };

 /* ───────── 21-22 · 세 갈래 호수 ─────────
    「물이 한 빛이 아니다. 세 가지 물이 기름처럼 섞이지 않고 나란히 흐른다. 배가 지나간 자리만 잠깐 다른 빛이 된다.」
    · 물: 빛이 다른 세 줄기의 물(먼 줄기 · 가운데 · 가까운 줄기)이 나란히 흐른다. 경계는 기름처럼 번들거리며 서로 밀어낼 뿐 섞이지 않는다.
    · 배가 지나간 자리(뱃자국)만 잠깐 다른 빛으로 물들었다가 원래 빛으로 돌아간다. */
 THEMES[22]={
  skyTop:'#08060a',skyMid:'#1c1622',skyHorizon:'#4a3c52',moon:'#f0e4f4',
  seaTop:'#9a7ea0',seaMid:'#5a4462',seaBottom:'#1c1220',
  crest:'#f4e8f6',swell:'#b294b8',hatch:'#fff0ff',boat:'#070508',rim:'#c8b0cc',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.9,drift:.8
 };
 const TRI=[{c:['#c87a8a','#8a3a50'],y0:0,y1:.3},{c:['#7aa8c8','#2e5a7e'],y0:.3,y1:.62},{c:['#c8b46a','#7a6a24'],y0:.62,y1:1.05}];
 LAYERS[22]={
  under(th){
   const n=N();let g='';
   TRI.forEach((b,i)=>{g+='<linearGradient id="tr'+i+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+b.c[0]+'"/><stop offset="1" stop-color="'+b.c[1]+'"/></linearGradient>';});
   let bands='';TRI.forEach((b,i)=>bands+='<path class="tr-b" data-i="'+i+'" fill="url(#tr'+i+')"/>');
   let edges='';for(let i=0;i<2;i++)edges+='<path class="tr-e" data-i="'+i+'"/><path class="tr-e2" data-i="'+i+'"/>';
   let sw='';for(let i=0;i<12;i++)sw+='<path/>';
   return '<defs>'+g+'<linearGradient id="trWake" x1="1" y1="0" x2="0" y2="0"><stop stop-color="#e8f4c8" stop-opacity=".85"/><stop offset=".5" stop-color="#a8e0a0" stop-opacity=".45"/><stop offset="1" stop-color="#a8e0a0" stop-opacity="0"/></linearGradient>'+
     (n?n.pattern('trOil','tr-oil',{size:256,cell:30,oct:3,rgb:[255,255,255],lo:.6,hi:.95,stretch:[3,1],seed:71},240,60):'')+'</defs>'+
    '<g class="tr-bands" clip-path="url(#lfxBelow)">'+bands+(n?'<g class="tr-o"><rect x="0" y="126" width="1200" height="80" fill="url(#trOil)" opacity=".18"/></g>':'')+'</g>'+
    '<g class="tr-edges">'+edges+'</g><g class="tr-swirl">'+sw+'</g>'+
    '<path class="tr-wake" fill="url(#trWake)"/>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   // 세 줄기: 수면부터 아래로 나란히. 경계선은 천천히 물결치며 서로 밀어냄
   const edgeY=(k,x)=>{const s=surf(x,t,a),H=200-s;return s+H*TRI[k].y1+Math.sin(x*.016+t*.5+k*2)*3+Math.sin(x*.05-t*.9+k)*1.2;};
   el.querySelectorAll('.tr-b').forEach(p=>{const i=+p.dataset.i;let top='',bot='';
    for(let x=-20;x<=820;x+=20){const yt=i===0?surf(x,t,a):edgeY(i-1,x),yb=i===2?205:edgeY(i,x);top+=(top?' L':'M')+x+','+f1(yt);bot=' L'+x+','+f1(yb+1)+bot;}
    p.setAttribute('d',top+bot+'Z');});
   el.querySelectorAll('.tr-e,.tr-e2').forEach(p=>{const i=+p.dataset.i,off=p.classList.contains('tr-e2')?1.6:0;let d='';for(let x=-20;x<=820;x+=10)d+=(d?' L':'M')+x+','+f1(edgeY(i,x)+off);p.setAttribute('d',d);});
   const o=el.querySelector('.tr-o');if(o)o.setAttribute('transform','translate('+f1(-((t*10)%240))+' 0)');
   // 기름 같은 경계의 소용돌이: 경계에서 말렸다 풀림(섞이지 않음)
   el.querySelectorAll('.tr-swirl path').forEach((p,i)=>{const k=i%2,per=4+(i%3),ph=((t+i*.9)/per)%1,cyc=Math.floor((t+i*.9)/per),x=120+((cyc*167+i*131)%560),y=edgeY(k,x),r=3+ph*6;
    p.setAttribute('d','M'+f1(x-r)+','+f1(y)+' a'+f1(r)+','+f1(r*.35)+' 0 1,1 '+f1(r*1.6)+',0 a'+f1(r*.6)+','+f1(r*.22)+' 0 1,1 '+f1(-r*.9)+',0');p.style.opacity=(Math.sin(Math.PI*ph)*.5).toFixed(3);});
   // 뱃자국: 배가 지나간 자리만 잠깐 다른 빛(움직임이 클수록 길고 진하게, 멈추면 옅게 사라짐)
   const sp=FX._speed!=null?FX._speed:cl(1-c.enter,0,1),L=40+180*Math.min(1,sp*1.6),sx=c.x-44*c.s;
   let top='',bot='';for(let k=0;k<=10;k++){const u=k/10,x=sx-u*L,s=surf(x,t,a);top+=(k?' L':'M')+f1(x)+','+f1(s+1);bot=' L'+f1(x)+','+f1(s+3+u*10)+bot;}
   const w=el.querySelector('.tr-wake');w.setAttribute('d',top+bot+'Z');w.style.opacity=(.25+.75*Math.min(1,(1-c.enter)*2.5)).toFixed(3);
  }
 };

 /* ───────── 21-23 · 은빛 호수 ─────────
    「물이 은빛으로 얇게 떨린다. 수면에 크기가 다른 은빛 종 셋이 떠 있다. 물 밑에서 … 종이 먼저 울고 …」
    · 물: 은빛. 수면 전체가 아주 잘게 떨려 금속처럼 반짝인다.
    · 은빛 종 셋: 크기가 다른 종 셋이 배 앞 수면에 떠서 까딱인다(입을 위로 하지 않고 고리를 위로 한 채, 몸통 절반쯤 잠김).
    · 물 밑에서 우는 종소리는 보이지 않는 것이라 그리지 않는다. */
 THEMES[23]={
  skyTop:'#06080a',skyMid:'#151b22',skyHorizon:'#3c4858',moon:'#f0f6fc',
  seaTop:'#b8c6d2',seaMid:'#6e7c8a',seaBottom:'#1e2630',
  crest:'#ffffff',swell:'#a8b8c8',hatch:'#ffffff',boat:'#05070a',rim:'#c0ccd8',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.8,drift:.75
 };
 const BELLS=[[470,16,1.25],[528,8,.85],[580,21,1.05]];   // [x, 수면 아래 깊이(앞쪽일수록 큼), 크기]
 function bell(){
  return '<path d="M-9,0 C-9,-4 -7.6,-6 -7,-10 C-6.4,-15 -4,-18 0,-18 C4,-18 6.4,-15 7,-10 C7.6,-6 9,-4 9,0 Q0,2.2 -9,0 Z" fill="url(#blBody)"/>'+
   '<path d="M-9,0 Q0,2.2 9,0 L9.6,1.4 Q0,4 -9.6,1.4 Z" fill="url(#blLip)"/>'+
   '<path d="M-5.4,-14 C-6.2,-10 -6.8,-6 -7.4,-1" stroke="#ffffff" stroke-width="1.2" fill="none" opacity=".7" stroke-linecap="round"/>'+
   '<path d="M-7.6,-9 Q0,-7.4 7.6,-9" stroke="#5a6676" stroke-width=".5" fill="none" opacity=".7"/><path d="M-8.4,-4 Q0,-2.4 8.4,-4" stroke="#5a6676" stroke-width=".5" fill="none" opacity=".7"/>'+
   '<path d="M-2.2,-18 Q-2.6,-22.6 0,-22.6 Q2.6,-22.6 2.2,-18" stroke="url(#blBody)" stroke-width="1.6" fill="none"/>';
 }
 LAYERS[23]={
  under(th){
   const n=N();let b='',fl='';BELLS.forEach((B,i)=>{b+='<g class="bl" data-i="'+i+'"><ellipse class="bl-rip"/><ellipse class="bl-rip b"/><g class="bl-ref" opacity=".35"><g transform="scale(1 -.6)">'+bell()+'</g></g><g class="bl-up">'+bell()+'</g><ellipse class="bl-ring"/></g>';});
   for(let i=0;i<26;i++)fl+='<path/>';
   return '<defs><linearGradient id="blBody" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#6c7886"/><stop offset=".3" stop-color="#e8f0f8"/><stop offset=".55" stop-color="#b8c4d0"/><stop offset="1" stop-color="#55606c"/></linearGradient>'+
     '<linearGradient id="blLip" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#4a5460"/><stop offset=".4" stop-color="#d8e2ec"/><stop offset="1" stop-color="#46505c"/></linearGradient>'+
     (n?n.pattern('slTrem','sl-trem',{size:128,cell:3,oct:2,rgb:[255,255,255],lo:.62,hi:.9,stretch:[3,1],seed:19},40,16):'')+'</defs>'+
    (n?'<g class="sl-t"><rect x="0" y="126" width="840" height="80" fill="url(#slTrem)" opacity=".3" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="sl-flick">'+fl+'</g><g class="bls">'+b+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   // 얇은 떨림: 결 무늬를 아주 잘게 흔들고, 짧은 은빛 반짝임이 빠르게 깜빡임
   const tr=el.querySelector('.sl-t');if(tr)tr.setAttribute('transform','translate('+f1(-((t*40)%40)+Math.sin(t*37)*.6)+' '+f1(Math.sin(t*29)*.4)+')');
   el.querySelectorAll('.sl-flick path').forEach((p,i)=>{const ph=((t*3+i*.37)%1),x=110+((Math.floor(t*3+i*.37)*97+i*173)%580),y=surf(x,t,a)+2+(i%6)*6,w=3+(i%4)*2;
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' L'+f1(x+w)+','+f1(y));p.style.opacity=(Math.sin(Math.PI*ph)*.8).toFixed(3);});
   el.querySelectorAll('.bl').forEach(g=>{const i=+g.dataset.i,[x,dep,s]=BELLS[i],y=surf(x,t,a)+dep,bob=Math.sin(t*1.3+i*2)*.9,rk=Math.sin(t*.9+i)*7;
    g.querySelector('.bl-up').setAttribute('transform','translate('+x+' '+f1(y+4*s+bob)+') rotate('+f1(rk)+') scale('+s+')');
    g.querySelector('.bl-ref').setAttribute('transform','translate('+x+' '+f1(y+5*s)+') rotate('+f1(-rk)+') scale('+s+')');
    const ring=g.querySelector('.bl-ring');ring.setAttribute('cx',x);ring.setAttribute('cy',f1(y+4.4*s+bob));ring.setAttribute('rx',f1(10.5*s));ring.setAttribute('ry',f1(1.8*s));
    g.querySelectorAll('.bl-rip').forEach((r,k)=>{const ph=((t*.45+k*.5+i*.2)%1);r.setAttribute('cx',x);r.setAttribute('cy',f1(y+4.4*s));r.setAttribute('rx',f1((12+ph*30)*s));r.setAttribute('ry',f1((2+ph*4)*s));r.style.opacity=((1-ph)*.45).toFixed(3);});
   });
  }
 };

 /* ───────── 21-24 · 남빛 호수 ─────────
    「물이 밤처럼 짙은 남빛이다. 하늘과 물이 같은 빛이라 어디가 끝인지 모른다. 멀리서 노 젓는 소리가 난다. 우리 배 소리가 아니다.」
    · 하늘과 물이 같은 짙은 남빛이고 수평선이 없다(물마루 · 먼 물결도 거의 보이지 않음).
    · 별이 하늘에도, 물에도 똑같이 떠 있어 배가 남빛 허공에 뜬 것처럼 보인다(별빛은 물에서만 아주 살짝 일렁임).
    · 노 젓는 소리는 보이지 않는 것이라 그리지 않는다. */
 THEMES[24]={
  skyTop:'#0a1230',skyMid:'#111c44',skyHorizon:'#162452',moon:'#000000',
  seaTop:'#162452',seaMid:'#111c44',seaBottom:'#0a1230',
  crest:'#5a70b0',swell:'#22326a',hatch:'#22326a',boat:'#03050c',rim:'#4a5a8a',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.7,drift:.7
 };
 LAYERS[24]={
  sky(th){let s='';for(let i=0;i<70;i++){const x=R(i)*800,y=R(i+300)*132,r=.35+R(i+600)*1.1;s+='<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+f2(r)+'" data-i="'+i+'"/>';}return '<g class="nv-stars">'+s+'</g>';},
  under(th){let s='';for(let i=0;i<70;i++){const x=R(i)*800,y=264-R(i+300)*132,r=.35+R(i+600)*1.1;if(y<134||y>205)continue;s+='<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="'+f2(r*1.4)+'" ry="'+f2(r*.8)+'" data-i="'+i+'"/>';}return '<g class="nv-wstars">'+s+'</g>';},
  paint(el,c){
   const {t}=c;
   el.querySelectorAll('.nv-stars circle').forEach((e,k)=>{const i=+e.dataset.i;e.style.opacity=(.45+.55*Math.abs(Math.sin(t*(.4+R(i+9)*.8)+i))).toFixed(2);});
   el.querySelectorAll('.nv-wstars ellipse').forEach((e,k)=>{const i=+e.dataset.i;e.style.opacity=(.35+.45*Math.abs(Math.sin(t*(.4+R(i+9)*.8)+i))).toFixed(2);e.setAttribute('transform','translate('+f1(Math.sin(t*1.1+i)*1.2)+' 0)');});
  }
 };

 /* ───────── 21-25 · 금빛 호수 ─────────
    「물이 금빛으로 반짝인다. 바닥이 보이지 않는다. 발치에 동전들이 쌓여 있다.」
    · 물: 금빛 반짝임이 수면을 가득 덮지만, 그 아래는 금세 어두워져 바닥이 보이지 않는다.
    · 동전: 배가 멈춘 뒤 선원의 발치(갑판)에 동전 더미가 어느새 쌓여 있다(가장자리가 반짝임). */
 THEMES[25]={
  skyTop:'#0a0804',skyMid:'#211a0c',skyHorizon:'#5a4618',moon:'#fff2c8',
  seaTop:'#c8a648',seaMid:'#5a4614',seaBottom:'#0a0702',
  crest:'#fff4c8',swell:'#d8b850',hatch:'#fff0c0',boat:'#080603',rim:'#e0c880',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.9,drift:.8
 };
 function coins(){
  // 갑판 위 동전 더미(배 기준): 두 무더기와 흩어진 몇 닢
  let s='';const piles=[[11,6,4.4],[17.5,4,3.4]];
  piles.forEach(([x,n,w],pi)=>{for(let k=0;k<n;k++){const y=-8.6-k*1.05,dx=(R(pi*10+k)-.5)*1.2;s+='<ellipse cx="'+f1(x+dx)+'" cy="'+f1(y+.5)+'" rx="'+f1(w*.5)+'" ry=".55" fill="#7a5a14"/><ellipse cx="'+f1(x+dx)+'" cy="'+f1(y)+'" rx="'+f1(w*.5)+'" ry=".55" fill="url(#gdCoin)"/>';}});
  [[7,-8.4],[14.6,-8.3],[20.4,-8.4],[23.6,-8.3]].forEach(([x,y],i)=>s+='<ellipse cx="'+x+'" cy="'+y+'" rx="1.5" ry=".5" fill="url(#gdCoin)" transform="rotate('+(i%2?8:-6)+' '+x+' '+y+')"/>');
  return s;
 }
 LAYERS[25]={
  under(th){
   const n=N();let sp='';for(let i=0;i<46;i++)sp+='<ellipse/>';
   return '<defs><linearGradient id="gdDeep" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#000" stop-opacity="0"/><stop offset=".35" stop-color="#0a0702" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".95"/></linearGradient>'+
     '<radialGradient id="gdSpk"><stop stop-color="#fffbe8"/><stop offset=".35" stop-color="#ffe08a" stop-opacity=".6"/><stop offset="1" stop-color="#ffc840" stop-opacity="0"/></radialGradient>'+
     (n?n.pattern('gdGlit','gd-glit',{size:128,cell:4,oct:2,rgb:[255,240,170],lo:.7,hi:.95,stretch:[2,1],seed:91},40,20):'')+'</defs>'+
    (n?'<g class="gd-g"><rect x="0" y="126" width="840" height="24" fill="url(#gdGlit)" opacity=".55" clip-path="url(#lfxBelow)"/></g>':'')+
    '<path class="gd-deep" fill="url(#gdDeep)"/><g class="gd-spark" fill="url(#gdSpk)">'+sp+'</g>';
  },
  surface(th){
   return '<defs><linearGradient id="gdCoin" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff2b0"/><stop offset=".5" stop-color="#e0b040"/><stop offset="1" stop-color="#9a7418"/></linearGradient></defs>'+
    '<g class="gd-coins">'+coins()+'<g class="gd-tw"><path d="M11,-15.4 l0,-2.4 M9.8,-16.6 l2.4,0" stroke="#fffbe8" stroke-width=".35"/><path d="M18,-13 l0,-2 M17,-14 l2,0" stroke="#fffbe8" stroke-width=".3"/></g></g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const g=el.querySelector('.gd-g');if(g)g.setAttribute('transform','translate('+f1(-((t*8)%40))+' '+f1(Math.sin(t*2)*.3)+')');
   let d='';for(let x=-20;x<=820;x+=20)d+=(d?' L':'M')+x+','+f1(surf(x,t,a)+6);el.querySelector('.gd-deep').setAttribute('d',d+' L820,200 L-20,200 Z');
   el.querySelectorAll('.gd-spark ellipse').forEach((p,i)=>{const per=.6+(i%5)*.18,ph=((t+i*.29)/per)%1,cyc=Math.floor((t+i*.29)/per),x=100+((cyc*131+i*191)%600),y=surf(x,t,a)+1+(i%5)*2.6,k=Math.sin(Math.PI*ph);
    p.setAttribute('cx',f1(x));p.setAttribute('cy',f1(y));p.setAttribute('rx',f1(1.5+k*4.5));p.setAttribute('ry',f1(.6+k*1.1));p.style.opacity=(k*.95).toFixed(3);});
   const cg=el.querySelector('.gd-coins'),ta=arrived(c);cg.setAttribute('transform',boatTf(c));cg.style.opacity=(ta<0?0:sm((ta-.3)/1.4)).toFixed(2);   // 배가 멈춘 뒤 어느새 발치에
   el.querySelector('.gd-tw').style.opacity=(Math.pow(Math.max(0,Math.sin(t*1.7)),8)).toFixed(2);
  }
 };

 const css=
  '.lakefx[data-lake="21"]{background:#070a0c;border-color:#4a5c62}.lakefx[data-lake="21"] .lfx-top{color:#dce8ec}'+
  '.lakefx[data-lake="21"] .lfx-reflection{display:none}'+
  '.lakefx .sd-rim{fill:none;stroke:#0b1215;stroke-width:1;opacity:.6}'+
  '.lakefx .sd-lap path{fill:none;stroke:#dbe8ec;stroke-width:.7}'+
  '.lakefx[data-lake="22"]{background:#0a080c;border-color:#7a6280}.lakefx[data-lake="22"] .lfx-top{color:#f4e8f6}'+
  '.lakefx .tr-e{fill:none;stroke:#fff8ff;stroke-width:1.1;stroke-opacity:.55}.lakefx .tr-e2{fill:none;stroke:#2a1a30;stroke-width:1.4;stroke-opacity:.35}'+
  '.lakefx .tr-swirl path{fill:none;stroke:#fff6ff;stroke-width:.7}'+
  '.lakefx[data-lake="23"]{background:#07090c;border-color:#7a8898}.lakefx[data-lake="23"] .lfx-top{color:#eef4fa}'+
  '.lakefx .sl-flick path{stroke:#ffffff;stroke-width:.8;stroke-linecap:round}'+
  '.lakefx .bl-ring{fill:none;stroke:#ffffff;stroke-width:.6;stroke-opacity:.6}.lakefx .bl-rip{fill:none;stroke:#e8f0f8;stroke-width:.6}'+
  '.lakefx[data-lake="24"]{background:#0a1230;border-color:#2a3a70;box-shadow:none}.lakefx[data-lake="24"] .lfx-top{color:#b8c8f0}'+
  '.lakefx[data-lake="24"] .lfx-horizon,.lakefx[data-lake="24"] .lfx-fars,.lakefx[data-lake="24"] .lfx-mist{display:none}'+
  '.lakefx[data-lake="24"] .lfx-crest{stroke-opacity:.1}.lakefx[data-lake="24"] .lfx-corner{background:linear-gradient(90deg,#060b20a0,transparent 22%,transparent 78%,#060b20a0)}'+
  '.lakefx[data-lake="24"] .lfx-vignette{box-shadow:inset 0 0 60px 10px #050a1c}'+
  '.lakefx .nv-stars circle{fill:#e8eeff}.lakefx .nv-wstars ellipse{fill:#d8e2ff}'+
  '.lakefx[data-lake="25"]{background:#0a0804;border-color:#8a7434}.lakefx[data-lake="25"] .lfx-top{color:#fff0c8}'+
  '.lakefx .gd-spark ellipse{mix-blend-mode:screen}';
 const st=document.createElement('style');st.id='lake-themes-v025f';st.textContent=css;document.head.appendChild(st);
})();

/* Great Lake v0.2.5 · 호수별 진입 장면 테마 (21-26 ~ 21-30)
   진입 묘사에서 구체적인 것만 그린다(소리처럼 보이지 않는 것은 그리지 않음).
   배가 도착한 뒤에야 있어야 할 것은 도착한 뒤에 나타낸다. */
(function(){
 'use strict';
 const FX=window.GREAT_LAKE_FX;if(!FX||!FX.themes||!FX.layers)return;
 const THEMES=FX.themes,LAYERS=FX.layers,N=()=>window.FxNoise;
 const f1=n=>n.toFixed(1),f2=n=>n.toFixed(2),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=k=>{k=cl(k,0,1);return k*k*(3-2*k);};
 const R=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 const boatTf=c=>'translate('+f2(c.x)+' '+f2(c.y)+') rotate('+f2(c.roll)+') scale('+c.s+')';
 const toWorld=(c,p)=>{const r=c.roll*Math.PI/180;return [c.x+c.s*(p[0]*Math.cos(r)-p[1]*Math.sin(r)),c.y+c.s*(p[0]*Math.sin(r)+p[1]*Math.cos(r))];};
 const arrived=c=>{const A=FX.ENTER_SECONDS||8;return c.t<A?-1:c.t-A;};

 /* ───────── 21-26 · 부르는 호수 ─────────
    「물이 시에나빛이다. 배가 들어서자 물 밑에서 어디선가 들었던 목소리가 올라온다. [플레이어]는 {내 자리}에 앉아 있다.」
    · 그리는 것: 시에나빛 물(구운 흙처럼 붉은 갈색). 물속에 고운 흙빛 결이 천천히 감돈다.
    · 그리지 않는 것: 목소리(소리), 앉은 자리(호수마다 달라지는 값). */
 THEMES[26]={
  skyTop:'#0a0605',skyMid:'#22140e',skyHorizon:'#55331f',moon:'#f4dcc4',
  seaTop:'#a8603a',seaMid:'#6a3418',seaBottom:'#1e0c05',
  crest:'#f4d0b0',swell:'#b86e44',hatch:'#ffe0c8',boat:'#080403',rim:'#d8a888',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.85,drift:.75
 };
 LAYERS[26]={
  under(th){
   const n=N();let sh='';for(let i=0;i<9;i++)sh+='<path/>';
   return '<defs>'+(n?n.pattern('snSilt','sn-silt',{size:256,cell:44,oct:4,rgb:[240,170,120],lo:.55,hi:.92,stretch:[3.2,1],seed:37},380,70):'')+
     (n?n.pattern('snDark','sn-dark',{size:256,cell:60,oct:3,rgb:[30,10,4],lo:.45,hi:.9,stretch:[2.4,1],seed:59},320,70):'')+'</defs>'+
    (n?'<g class="sn-a"><rect x="0" y="126" width="1600" height="80" fill="url(#snSilt)" opacity=".26" clip-path="url(#lfxBelow)"/></g><g class="sn-b"><rect x="0" y="126" width="1600" height="80" fill="url(#snDark)" opacity=".45" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="sn-sheen">'+sh+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const A=el.querySelector('.sn-a'),B=el.querySelector('.sn-b');if(A)A.setAttribute('transform','translate('+f1(-((t*4)%380))+' '+f1(Math.sin(t*.3)*1.5)+')');if(B)B.setAttribute('transform','translate('+f1(-320+((t*2.6)%320))+' 0)');
   el.querySelectorAll('.sn-sheen path').forEach((p,i)=>{const per=5+i%3,ph=((t+i*1.2)/per)%1,cyc=Math.floor((t+i*1.2)/per),x=120+((cyc*157+i*223)%560),w=12+(i%3)*8;
    let d='',e='';for(let s=0;s<=6;s++){const xx=x-w+s*w/3,yy=surf(xx,t,a)+3+(i%4)*8;d+=(s?' L':'M')+f1(xx)+','+f1(yy);e=' L'+f1(xx)+','+f1(yy+1.2)+e;}
    p.setAttribute('d',d+e+'Z');p.style.opacity=(Math.sin(Math.PI*ph)*.45).toFixed(3);});
  }
 };

 /* ───────── 21-27 · 도는 호수 ─────────
    「물이 청색빛이다. 배가 들어서자 뱃머리가 저절로 한쪽으로 쏠린다. 멀리서 물이 한 방향으로 감기는 소용돌이 소리가 난다. 가운데로 갈수록 물빛이 짙다.」
    · 물: 청색빛. 배 앞쪽 수면에 크게 감기는 물결(원근으로 눌린 나선)이 한 방향으로 돌고, 가운데로 갈수록 물빛이 짙어진다.
    · 배: 들어선 뒤 뱃머리가 저절로 한쪽으로 쏠린다(배가 비스듬히 돌아가 뱃머리가 이쪽으로 틀어지는 모습).
    · 소용돌이 소리는 그리지 않는다. */
 THEMES[27]={
  skyTop:'#040a0a',skyMid:'#0e2224',skyHorizon:'#285254',moon:'#d8f4f2',
  seaTop:'#5aa4a0',seaMid:'#2a6664',seaBottom:'#0a2222',
  crest:'#dcfaf6',swell:'#6ab4b0',hatch:'#e0fffa',boat:'#040808',rim:'#a8d4d0',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.9,drift:.4
 };
 const VX={x:520,y:164,rx:220,ry:30};   // 소용돌이 중심(배 앞 · 보는 쪽) · 원근으로 눌린 크기
 LAYERS[27]={
  under(th){
   let arms='';for(let i=0;i<3;i++)for(let j=0;j<3;j++)arms+='<path class="vx-arm" data-i="'+i+'" data-j="'+j+'"/>';
   let fl='';for(let i=0;i<22;i++)fl+='<ellipse/>';
   return '<defs><radialGradient id="vxDeep" cx=".5" cy=".5" r=".5"><stop stop-color="#031212" stop-opacity=".95"/><stop offset=".35" stop-color="#0a2e2e" stop-opacity=".6"/><stop offset=".75" stop-color="#1a5050" stop-opacity=".22"/><stop offset="1" stop-color="#2a6664" stop-opacity="0"/></radialGradient></defs>'+
    '<g clip-path="url(#lfxBelow)"><ellipse cx="'+VX.x+'" cy="'+VX.y+'" rx="'+VX.rx+'" ry="'+VX.ry*1.4+'" fill="url(#vxDeep)"/>'+
     '<g class="vx-arms">'+arms+'</g><g class="vx-fl">'+fl+'</g></g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const rot=t*.55;   // 한 방향(시계 방향)으로 감김
   // 나선 팔 셋: 바깥에서 안쪽으로 감겨 들며 점점 가늘고 진해짐(구간마다 굵기 · 밝기 다르게)
   el.querySelectorAll('.vx-arm').forEach(p=>{const i=+p.dataset.i,j=+p.dataset.j;let d='';
    for(let k=0;k<=24;k++){const u=(j+k/24)/3,ang=rot+i*Math.PI*2/3+Math.log(1+u*6)*2.1,r=Math.pow(1-u,1.25)*.98+.02;d+=(k?' L':'M')+f1(VX.x+Math.cos(ang)*VX.rx*r)+','+f1(VX.y+Math.sin(ang)*VX.ry*r);}
    p.setAttribute('d',d);p.style.strokeWidth=(2.4-j*.7).toFixed(1);p.style.strokeOpacity=(.22+j*.14).toFixed(2);});
   // 감겨 드는 물보라 조각: 바깥에서 안쪽으로 나선을 따라 끌려 들어감
   el.querySelectorAll('.vx-fl ellipse').forEach((e,i)=>{const per=6+(i%5),ph=((t+i*.9)/per)%1,ang=rot*1.3+i*.8+ph*Math.PI*3,r=1-ph*.92;
    e.setAttribute('cx',f1(VX.x+Math.cos(ang)*VX.rx*r));e.setAttribute('cy',f1(VX.y+Math.sin(ang)*VX.ry*r));e.setAttribute('rx',f1(1.6*r+.4));e.setAttribute('ry',f1(.5*r+.2));e.style.opacity=(Math.sin(Math.PI*ph)*.7).toFixed(3);});
   // 뱃머리가 저절로 한쪽으로 쏠림: 들어선 뒤 배가 비스듬히 돌아감(옆모습이 짧아지며 기울고, 조금씩 끌려감)
   const ta=c.t-1.2,k=sm(ta/5),yaw=k*(.4+.05*Math.sin(t*.7)),boat=el.querySelector('.lfx-boat');
   if(boat&&k>0){const tf=boat.getAttribute('transform')||'';boat.setAttribute('transform',tf+' scale('+f2(1-yaw*.5)+' 1) skewY('+f1(yaw*15)+')');
    const ref=el.querySelector('.lfx-reflection');if(ref){const rt=ref.getAttribute('transform')||'';ref.setAttribute('transform',rt+' scale('+f2(1-yaw*.55)+' 1) skewY('+f1(-yaw*14)+')');}}
  }
 };

 /* ───────── 21-28 · 별빛 호수 ─────────
    「물이 별처럼 반짝인다. 물에 별이 함께 떠 있다. 어느 쪽이 위인지 헷갈린다.」
    · 물: 수면 곳곳이 별처럼 빛났다 꺼진다(반짝이는 물).
    · 별: 하늘의 별과 함께 물에도 별이 떠 있다(비친 별 + 물에만 있는 별, 일부는 하늘에만 있음).
    · 위아래가 헷갈림: 배가 물에 거울처럼 또렷이 거꾸로 비쳐, 위의 배와 아래의 배가 똑같이 보인다. */
 THEMES[28]={
  skyTop:'#050a14',skyMid:'#0c1628',skyHorizon:'#1a2a44',moon:'#000000',
  seaTop:'#1e2e48',seaMid:'#0e1830',seaBottom:'#050a16',
  crest:'#9ab0d8',swell:'#2a3e60',hatch:'#c8d8ff',boat:'#020408',rim:'#8aa0c8',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.7,drift:.7
 };
 const STARS=[];for(let i=0;i<64;i++)STARS.push({x:R(i)*800,y:6+R(i+200)*118,r:.35+R(i+400)*1.15,mode:R(i+600)<.18?'sky':R(i+600)<.82?'both':'water'});
 LAYERS[28]={
  sky(th){let s='';STARS.forEach((S,i)=>{if(S.mode!=='water')s+='<circle cx="'+f1(S.x)+'" cy="'+f1(S.y)+'" r="'+f2(S.r)+'" data-i="'+i+'"/>';});return '<g class="st-sky">'+s+'</g>';},
  under(th){
   let s='';STARS.forEach((S,i)=>{if(S.mode==='sky')return;const y=2*132-S.y;if(y<134||y>205)return;s+='<g data-i="'+i+'"><circle cx="'+f1(S.x)+'" cy="'+f1(y)+'" r="'+f2(S.r*1.1)+'"/><ellipse class="st-glow" cx="'+f1(S.x)+'" cy="'+f1(y)+'" rx="'+f2(S.r*4)+'" ry="'+f2(S.r*1.2)+'"/></g>';});
   let gl='';for(let i=0;i<40;i++)gl+='<ellipse/>';
   return '<defs><radialGradient id="stGlow"><stop stop-color="#e8f0ff" stop-opacity=".55"/><stop offset="1" stop-color="#e8f0ff" stop-opacity="0"/></radialGradient></defs>'+
    '<g class="st-water">'+s+'</g><g class="st-glim">'+gl+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   el.querySelectorAll('.st-sky circle').forEach(e=>{const i=+e.dataset.i;e.style.opacity=(.45+.55*Math.abs(Math.sin(t*(.4+R(i+9)*.8)+i))).toFixed(2);});
   el.querySelectorAll('.st-water g').forEach(g=>{const i=+g.dataset.i;g.style.opacity=(.4+.5*Math.abs(Math.sin(t*(.4+R(i+9)*.8)+i+.6))).toFixed(2);g.setAttribute('transform','translate('+f1(Math.sin(t*.9+i)*1.4)+' '+f1(Math.sin(t*1.3+i)*.5)+')');});
   el.querySelectorAll('.st-glim ellipse').forEach((p,i)=>{const per=1+(i%5)*.3,ph=((t+i*.41)/per)%1,cyc=Math.floor((t+i*.41)/per),x=80+((cyc*137+i*211)%640),y=surf(x,t,a)+2+(i%7)*7,k=Math.sin(Math.PI*ph);
    p.setAttribute('cx',f1(x));p.setAttribute('cy',f1(y));p.setAttribute('rx',f1(1+k*3.4));p.setAttribute('ry',f1(.5+k*.9));p.setAttribute('fill','url(#stGlow)');p.style.opacity=(k*.95).toFixed(3);});
  }
 };

 /* ───────── 21-29 · 하늘빛 호수 ─────────
    「하늘빛 물이 얼음과 섞여 동동 떠다닌다. 입김이 하얗게 나온다. 뱃머리 앞쪽 물이 얼어붙어 있다. 그 아래로 물 흐르는 소리가 난다.」
    · 물: 하늘빛. 크고 작은 얼음 조각이 떠서 동동 흔들린다(물 위로 드러난 윗면 · 물속으로 비치는 옆면).
    · 입김: 선원의 입에서 하얀 입김이 주기적으로 나와 흩어진다.
    · 얼어붙은 물: 배가 멈춘 자리 바로 앞(뱃머리 앞)부터 수면이 하얗게 얼어 있다(금 없는 얼음판, 가장자리에 서리).
    · 얼음 밑 물소리는 그리지 않는다. */
 THEMES[29]={
  skyTop:'#0a121a',skyMid:'#22384a',skyHorizon:'#5c7e96',moon:'#ffffff',
  seaTop:'#9ec4dc',seaMid:'#4c7892',seaBottom:'#122838',
  crest:'#ffffff',swell:'#9cc0d8',hatch:'#ffffff',boat:'#050a0e',rim:'#c0d8e8',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.6,drift:.12
 };
 const FLOES=[];for(let i=0;i<16;i++)FLOES.push({x:30+R(i)*360,d:R(i+50),w:6+R(i+90)*16,seed:i});
 const ICE_X=432;   // 얼음판이 시작되는 자리(배가 멈추는 뱃머리 바로 앞)
 LAYERS[29]={
  under(th){
   const n=N();let fl='';FLOES.forEach((F,i)=>fl+='<g class="ic-f" data-i="'+i+'"><path class="ic-under"/><path class="ic-top"/><path class="ic-edge"/></g>');
   return '<defs><linearGradient id="icTop" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#d8eaf6"/></linearGradient>'+
     '<linearGradient id="icSheet" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f4fbff"/><stop offset=".4" stop-color="#d4e8f4"/><stop offset="1" stop-color="#a8c8dc"/></linearGradient>'+
     '<linearGradient id="icFade" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".06" stop-color="#fff" stop-opacity="1"/></linearGradient>'+
     (n?n.pattern('icFrost','ic-frost',{size:128,cell:5,oct:3,rgb:[255,255,255],lo:.55,hi:.9,seed:23},50,30):'')+'</defs>'+
    '<g class="ic-floes">'+fl+'</g>'+
    '<path class="ic-sheet" fill="url(#icSheet)"/>'+(n?'<path class="ic-frost" fill="url(#icFrost)" opacity=".55"/>':'')+'<path class="ic-sheet-rim"/><path class="ic-sheet-face"/>';
  },
  surface(th){let s='';for(let i=0;i<5;i++)s+='<path/>';return '<defs><radialGradient id="brGrad"><stop stop-color="#ffffff" stop-opacity=".85"/><stop offset=".6" stop-color="#f4faff" stop-opacity=".35"/><stop offset="1" stop-color="#f4faff" stop-opacity="0"/></radialGradient></defs><g class="br-puffs">'+s+'</g>';},
  paint(el,c){
   const {t,a,surf}=c;
   // 떠다니는 얼음 조각
   el.querySelectorAll('.ic-f').forEach(g=>{const F=FLOES[+g.dataset.i],x=F.x+Math.sin(t*.12+F.seed)*8,depth=F.d,y=surf(x,t,a)+2+depth*34,w=F.w*(.6+depth*.7),bob=Math.sin(t*1.6+F.seed*2)*.6,tilt=Math.sin(t*1.1+F.seed)*.06;
    const top='M'+f1(x-w)+','+f1(y+bob-w*.05)+' L'+f1(x-w*.6)+','+f1(y+bob-w*.18-tilt*w)+' L'+f1(x+w*.4)+','+f1(y+bob-w*.2+tilt*w)+' L'+f1(x+w)+','+f1(y+bob-w*.04)+' L'+f1(x+w*.5)+','+f1(y+bob+w*.08)+' L'+f1(x-w*.7)+','+f1(y+bob+w*.07)+' Z';
    g.querySelector('.ic-top').setAttribute('d',top);g.querySelector('.ic-top').setAttribute('fill','url(#icTop)');
    g.querySelector('.ic-under').setAttribute('d','M'+f1(x-w*.9)+','+f1(y+bob)+' L'+f1(x+w*.9)+','+f1(y+bob)+' L'+f1(x+w*.6)+','+f1(y+bob+w*.32)+' L'+f1(x-w*.5)+','+f1(y+bob+w*.3)+' Z');
    g.querySelector('.ic-edge').setAttribute('d','M'+f1(x-w)+','+f1(y+bob-w*.05)+' L'+f1(x-w*.7)+','+f1(y+bob+w*.07)+' L'+f1(x+w*.5)+','+f1(y+bob+w*.08)+' L'+f1(x+w)+','+f1(y+bob-w*.04));
   });
   // 뱃머리 앞 얼음판: 고정된 자리(배가 와서 그 앞에 멈춤)
   // 얼음판은 배가 놓인 물길(수면 가까운 띠) 앞쪽으로 펼쳐지고, 보는 쪽 가장자리는 들쭉날쭉 깨져 있음
   let top='',bot='';for(let x=ICE_X;x<=820;x+=10){const ws=surf(x,t,a),j=x===ICE_X?0:Math.sin(x*.7)*.6;top+=(top?' L':'M')+x+','+f1(ws-1.6+j);
    const near=ws+12+Math.min(1,(x-ICE_X)/60)*12+Math.sin(x*.31)*2.4+Math.sin(x*.83)*1.2;bot=' L'+x+','+f1(near)+bot;}
   const sheet=top+bot+' L'+(ICE_X-3)+','+f1(surf(ICE_X,t,a)+6)+' Z';
   el.querySelector('.ic-sheet').setAttribute('d',sheet);const fr=el.querySelector('.ic-frost');if(fr)fr.setAttribute('d',sheet);
   el.querySelector('.ic-sheet-rim').setAttribute('d',top);
   let face='';for(let x=ICE_X;x<=820;x+=10)face+=(face?' L':'M')+x+','+f1(surf(x,t,a)+1.2);el.querySelector('.ic-sheet-face').setAttribute('d',face);
   // 입김: 선원 입 언저리에서 주기적으로 하얗게 나와 위로 흩어짐
   const mouth=toWorld(c,[30.4,-30.2]);
   el.querySelectorAll('.br-puffs path').forEach((p,i)=>{const per=3.2,ph=((t+i*.42)/per)%1;if(ph>.55){p.style.opacity='0';return;}
    const k=ph/.55,x=mouth[0]+2+k*16+i*.5,y=mouth[1]-k*7+Math.sin(k*5+i)*1.4,r=1.2+k*6;
    p.setAttribute('d','M'+f1(x-r)+','+f1(y)+' a'+f1(r)+','+f1(r*.6)+' 0 1,1 '+f1(r*2)+',0 a'+f1(r)+','+f1(r*.6)+' 0 1,1 '+f1(-r*2)+',0 Z');
    p.setAttribute('fill','url(#brGrad)');p.style.opacity=(Math.sin(Math.PI*k)*.75).toFixed(3);});
  }
 };

 /* ───────── 21-30 · 고동빛 호수 ─────────
    「물이 고동빛이다. 물 위로 신발이 한 짝씩 떠 온다. 크기도 모양도 제각각이다. 짝이 맞는 것은 하나도 없다.」
    · 물: 고동빛(검붉은 갈색 위로 구릿빛 광택).
    · 신발: 배가 멈춘 뒤, 앞쪽에서 신발이 한 짝씩 물살에 실려 떠 와 배 곁을 지나간다.
      장화 · 구두 · 굽 높은 구두 · 짚신 · 아이 신 · 끈 운동화 · 털신 — 크기도 모양도 다르고, 같은 짝은 없다. */
 THEMES[30]={
  skyTop:'#0a0605',skyMid:'#22140e',skyHorizon:'#5a3424',moon:'#f4dcc8',
  seaTop:'#8a4a30',seaMid:'#4e2414',seaBottom:'#160805',
  crest:'#f0c8a8',swell:'#a8603e',hatch:'#ffe0c8',boat:'#080403',rim:'#d8a888',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.85,drift:.7
 };
 const SHOE={
  boot:'<path d="M-6,-1 L-6,-12 L-1,-12 L-1,-5 Q2,-5 6,-3 Q8,-2 8,0 L-6,0 Z" fill="#2a2a22"/><path d="M-6,-12 L-1,-12" stroke="#5a5a48" stroke-width=".8"/><path d="M-6,0 L8,0" stroke="#111" stroke-width="1"/>',
  dress:'<path d="M-6,0 Q-6,-3 -3,-3.6 L2,-3.6 Q6,-3.4 7.6,-1.4 Q8,0 6,0 Z" fill="#3a1c10"/><path d="M-3.4,-3.4 Q-1,-1.8 2,-3.4" stroke="#7a4a30" stroke-width=".5" fill="none"/><path d="M-6,0 L7,0" stroke="#120806" stroke-width=".9"/>',
  heel:'<path d="M-6,-5 Q-6,-6 -5,-6 L-3.6,-6 L-1,-2.4 Q3,-1.6 6.6,-.8 Q7.4,0 6,0 L-3,0 Z" fill="#8a1c2a"/><path d="M-6,-5 L-6.2,0 L-5,0 Z" fill="#4a0a12"/><path d="M-3.6,-6 L-1,-2.4" stroke="#c84a5a" stroke-width=".4"/>',
  straw:'<path d="M-6,0 Q-6.6,-1.8 -5,-2 L5,-2.2 Q7,-2 7,-.8 Q7,0 5.6,0 Z" fill="#c8a868"/><path d="M-4,-2 L4.5,-4.6 M-1,-2.1 L4.5,-4.6 M2,-2.1 L4.5,-4.6" stroke="#8a6a38" stroke-width=".5"/><path d="M-5,-1 L6,-1.2" stroke="#9a7a48" stroke-width=".35" stroke-dasharray=".8 .6"/>',
  child:'<path d="M-3.6,0 Q-3.8,-2.6 -2,-2.8 L1.4,-2.8 Q3.8,-2.4 4,-.8 Q4,0 3,0 Z" fill="#c84a3a"/><path d="M-1.6,-2.8 L-1.4,-1.2 L2,-1.2 L2,-2.8" stroke="#f4e0c8" stroke-width=".5" fill="none"/>',
  sneaker:'<path d="M-6,0 Q-6.2,-3.4 -4,-3.8 L0,-4 Q3,-2.6 6,-2 Q7.6,-1.4 7.4,0 Z" fill="#d8d4c8"/><path d="M-6,0 L7.4,0 L7.4,.8 L-6,.8 Z" fill="#8a8478"/><path d="M-2,-3.6 L1.6,-2.4 M-1,-3.8 L2.4,-2.6 M0,-3.9 L3.2,-2.8" stroke="#3a3a6a" stroke-width=".4"/>',
  fur:'<path d="M-5.4,0 Q-6,-5 -4,-7 L1,-7 Q2,-4 5,-2.6 Q7,-1.6 6.4,0 Z" fill="#6a4a30"/><path d="M-4.4,-7 Q-1.4,-8.2 1.4,-7" stroke="#d8c0a0" stroke-width="1.4" stroke-linecap="round" fill="none"/>'
 };
 const SHOES=[['boot',1.05,0],['heel',.9,1],['straw',1,0],['child',.8,1],['dress',1,0],['sneaker',.95,1],['fur',1.05,0],['heel',.7,0],['boot',.75,1],['straw',.85,1]];   // [모양, 크기, 앞코 방향(0 왼쪽 · 1 오른쪽)] — 같은 짝 없음
 LAYERS[30]={
  under(th){
   const n=N();let sh='';SHOES.forEach((S,i)=>{sh+='<g class="sh" data-i="'+i+'"><ellipse class="sh-rip"/><g class="sh-ref" opacity=".3"><g transform="scale(1 -.5)">'+SHOE[S[0]]+'</g></g><g class="sh-up">'+SHOE[S[0]]+'</g><path class="sh-wl"/></g>';});
   let gl='';for(let i=0;i<10;i++)gl+='<path/>';
   return '<defs>'+(n?n.pattern('gdRust','gd-rust',{size:256,cell:40,oct:4,rgb:[230,150,100],lo:.6,hi:.92,stretch:[3,1],seed:47},320,70):'')+'</defs>'+
    (n?'<g class="gd-r"><rect x="0" y="126" width="1600" height="80" fill="url(#gdRust)" opacity=".22" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="gd-gl">'+gl+'</g><g class="shoes">'+sh+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const r=el.querySelector('.gd-r');if(r)r.setAttribute('transform','translate('+f1(-((t*5)%320))+' 0)');
   el.querySelectorAll('.gd-gl path').forEach((p,i)=>{const per=4+i%3,ph=((t+i*1.1)/per)%1,cyc=Math.floor((t+i*1.1)/per),x=120+((cyc*151+i*197)%560),y=surf(x,t,a)+3+(i%4)*9,w=10+(i%3)*8;
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' Q'+f1(x)+','+f1(y-1.2)+' '+f1(x+w)+','+f1(y));p.style.opacity=(Math.sin(Math.PI*ph)*.5).toFixed(3);});
   // 신발: 배가 멈춘 뒤 한 짝씩 앞(오른쪽)에서 떠 와 배 곁을 지나 뒤로 흘러감
   const ta=arrived(c);
   el.querySelectorAll('.sh').forEach(g=>{const i=+g.dataset.i,[kind,s,dir]=SHOES[i];
    const start=.4+i*1.5,dur=10,k=ta<0?-1:(ta-start)/dur;
    if(k<0||k>1){g.style.opacity='0';return;}
    const lane=i%3,depth=[8,18,30][lane],x=650-k*640,y=surf(x,t,a)+depth,sc=s*(.75+lane*.22),bob=Math.sin(t*1.7+i)*.6,rk=Math.sin(t*1.2+i)*5;
    g.style.opacity=Math.min(1,k*10,(1-k)*10).toFixed(2);
    const flip=dir?1:-1;
    g.querySelector('.sh-up').setAttribute('transform','translate('+f1(x)+' '+f1(y+1.4*sc+bob)+') rotate('+f1(rk)+') scale('+f2(sc*flip)+' '+f2(sc)+')');
    g.querySelector('.sh-ref').setAttribute('transform','translate('+f1(x)+' '+f1(y+2*sc)+') rotate('+f1(-rk)+') scale('+f2(sc*flip)+' '+f2(sc)+')');
    const rp=g.querySelector('.sh-rip');rp.setAttribute('cx',f1(x));rp.setAttribute('cy',f1(y+1.6*sc));rp.setAttribute('rx',f1(9*sc+Math.sin(t*2+i)*1));rp.setAttribute('ry',f1(1.6*sc));
    g.querySelector('.sh-wl').setAttribute('d','M'+f1(x-8*sc)+','+f1(y+1.5*sc+bob)+' Q'+f1(x)+','+f1(y+2.4*sc+bob)+' '+f1(x+8*sc)+','+f1(y+1.5*sc+bob));
   });
  }
 };

 const css=
  '.lakefx[data-lake="26"]{background:#0c0705;border-color:#7a4a30}.lakefx[data-lake="26"] .lfx-top{color:#f4dcc8}'+
  '.lakefx .sn-sheen path{fill:#ffd8b8}'+
  '.lakefx[data-lake="27"]{background:#050b0b;border-color:#3a6a68}.lakefx[data-lake="27"] .lfx-top{color:#dcf4f2}'+
  '.lakefx .vx-arm{fill:none;stroke:#bff0ea;stroke-linecap:round}.lakefx .vx-fl ellipse{fill:#e0fffa}'+
  '.lakefx[data-lake="28"]{background:#050a14;border-color:#2a3a5a}.lakefx[data-lake="28"] .lfx-top{color:#c8d8f4}'+
  '.lakefx[data-lake="28"] .lfx-reflection{opacity:.85!important;filter:none}.lakefx[data-lake="28"] .lfx-horizon{stroke-opacity:.06}'+
  '.lakefx .st-sky circle,.lakefx .st-water circle{fill:#eef4ff}.lakefx .st-glow{fill:url(#stGlow)}'+
  '.lakefx .st-glim ellipse{mix-blend-mode:screen}'+
  '.lakefx[data-lake="29"]{background:#0a121a;border-color:#6a8aa0}.lakefx[data-lake="29"] .lfx-top{color:#f0f8ff}'+
  '.lakefx .ic-under{fill:#cfe6f4;opacity:.45}.lakefx .ic-edge{fill:none;stroke:#7aa0b8;stroke-width:.5;stroke-opacity:.8}'+
  '.lakefx .ic-sheet-rim{fill:none;stroke:#ffffff;stroke-width:1.2;stroke-opacity:.9}.lakefx .ic-sheet-face{fill:none;stroke:#8ab0c8;stroke-width:.8;stroke-opacity:.6}'+
  '.lakefx[data-lake="30"]{background:#0c0605;border-color:#7a4a30}.lakefx[data-lake="30"] .lfx-top{color:#f4dcc8}'+
  '.lakefx .gd-gl path{fill:none;stroke:#f0c8a0;stroke-width:1;stroke-linecap:round}'+
  '.lakefx .sh-rip{fill:none;stroke:#f0c8a8;stroke-width:.6;stroke-opacity:.5}.lakefx .sh-wl{fill:none;stroke:#f4d4b8;stroke-width:.6;stroke-opacity:.6}';
 const st=document.createElement('style');st.id='lake-themes-v025g';st.textContent=css;document.head.appendChild(st);
})();

/* Great Lake v0.2.5 · 호수별 진입 장면 테마 (21-31 ~ 21-35)
   진입 묘사에서 구체적인 것만 그린다(소리처럼 보이지 않는 것은 그리지 않음).
   배가 도착한 뒤에야 있어야 할 것은 도착한 뒤에 나타낸다. */
(function(){
 'use strict';
 const FX=window.GREAT_LAKE_FX;if(!FX||!FX.themes||!FX.layers)return;
 const THEMES=FX.themes,LAYERS=FX.layers,N=()=>window.FxNoise;
 const f1=n=>n.toFixed(1),f2=n=>n.toFixed(2),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=k=>{k=cl(k,0,1);return k*k*(3-2*k);};
 const R=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 const boatTf=c=>'translate('+f2(c.x)+' '+f2(c.y)+') rotate('+f2(c.roll)+') scale('+c.s+')';
 const toWorld=(c,p)=>{const r=c.roll*Math.PI/180;return [c.x+c.s*(p[0]*Math.cos(r)-p[1]*Math.sin(r)),c.y+c.s*(p[0]*Math.sin(r)+p[1]*Math.cos(r))];};
 const arrived=c=>{const A=FX.ENTER_SECONDS||8;return c.t<A?-1:c.t-A;};
 const EDGE=x=>132+Math.sin(x*0.0062+0.8)*5;   // 물 끝(배가 뜬 수면 선)의 고정 높이

 /* ───────── 21-31 · 자줏빛 호수 ─────────
    「물이 자줏빛이다. 수면이 쟁반처럼 한쪽으로 들렸다가 내려앉는다. 물 끝이 자꾸 비스듬하다. 배 한가운데에 나무 궤짝 하나가 실려 있다.」
    · 물: 자줏빛. 수면 전체(물 끝 · 물결 · 배까지)가 쟁반처럼 오른쪽이 들렸다가 출렁이며 내려앉는다.
      내려앉아도 완전히 수평으로 돌아오지 않아 물 끝이 늘 조금 비스듬하다. 기울 때마다 물결 빛이 낮은 쪽으로 쏠린다.
    · 궤짝: 배 한가운데(조타실과 작살잡이 사이) 갑판 위에 실린 나무 궤짝. 배와 함께 들어온다(실려 있는 짐).
      기울 때마다 갑판 위에서 조금 미끄러졌다 돌아온다. */
 THEMES[31]={
  skyTop:'#08050e',skyMid:'#1c1030',skyHorizon:'#4a2a5e',moon:'#ecd8f4',
  seaTop:'#9a52a8',seaMid:'#521f66',seaBottom:'#170822',
  crest:'#f4d4fa',swell:'#a462b4',hatch:'#fae2ff',boat:'#06030a',rim:'#cfa8de',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.75,drift:.45
 };
 function tilt31(t){
  const P=10.5,u=(t%P)/P;let v;
  if(u<.3)v=sm(u/.3);else if(u<.42)v=1;else{const k=(u-.42)/.58;v=Math.exp(-4.5*k)*Math.cos(k*Math.PI*2.2);}
  return {lift:v,ang:-(1.3+3.6*v)-Math.sin(t*1.7)*.12};   // 음수: 오른쪽이 들림
 }
 const CRATE=(function(){
  // 배 기준 좌표: 갑판 y=-8, 조타실 x -14~8, 작살잡이 x 22~32 → 궤짝은 x 9.4~20.6
  const x0=9.4,x1=20.6,y0=-16.6,y1=-8,dx=1.5,dy=-1.3;
  return '<ellipse cx="'+f1((x0+x1)/2+.6)+'" cy="-7.7" rx="7" ry=".7" fill="#000" opacity=".55"/>'+
   '<path d="M'+x0+','+y0+' L'+(x0+dx)+','+(y0+dy)+' L'+(x1+dx)+','+(y0+dy)+' L'+x1+','+y0+' Z" fill="url(#puCrateTop)"/>'+
   '<path d="M'+x1+','+y0+' L'+(x1+dx)+','+(y0+dy)+' L'+(x1+dx)+','+(y1+dy)+' L'+x1+','+y1+' Z" fill="#c08a52"/>'+
   '<rect x="'+x0+'" y="'+y0+'" width="'+(x1-x0)+'" height="'+(y1-y0)+'" fill="url(#puCrateFace)"/>'+
   '<path d="M'+x0+','+(y0+2.9)+' L'+x1+','+(y0+2.9)+' M'+x0+','+(y0+5.75)+' L'+x1+','+(y0+5.75)+'" stroke="#2a1608" stroke-width=".35" stroke-opacity=".8"/>'+
   '<path d="M'+(x0+1.5)+','+(y0+1.1)+' Q'+(x0+4)+','+(y0+1.5)+' '+(x0+7)+','+(y0+1)+' M'+(x0+3)+','+(y0+4.2)+' Q'+(x0+6)+','+(y0+4.6)+' '+(x1-2)+','+(y0+4)+' M'+(x0+2)+','+(y0+7.2)+' Q'+(x0+5)+','+(y0+7.6)+' '+(x1-3)+','+(y0+7)+'" stroke="#3a2210" stroke-width=".22" fill="none" stroke-opacity=".7"/>'+
   '<rect x="'+x0+'" y="'+y0+'" width="1.3" height="'+(y1-y0)+'" fill="#5a3618"/><rect x="'+(x1-1.3)+'" y="'+y0+'" width="1.3" height="'+(y1-y0)+'" fill="#7a4e26"/>'+
   '<path d="M'+(x0+1.3)+','+(y1-.4)+' L'+(x1-1.3)+','+(y0+.4)+'" stroke="#5a3618" stroke-width="1.1"/>'+
   '<path d="M'+x0+','+(y0+.6)+' L'+x0+','+y0+' L'+(x0+.9)+','+y0+' M'+x1+','+(y0+.6)+' L'+x1+','+y0+' L'+(x1-.9)+','+y0+' M'+x0+','+(y1-.6)+' L'+x0+','+y1+' L'+(x0+.9)+','+y1+' M'+x1+','+(y1-.6)+' L'+x1+','+y1+' L'+(x1-.9)+','+y1+'" stroke="#1a1a1e" stroke-width=".6" fill="none"/>'+
   [[x0+.65,y0+1.4],[x0+.65,y1-1.4],[x1-.65,y0+1.4],[x1-.65,y1-1.4]].map(p=>'<circle cx="'+f1(p[0])+'" cy="'+f1(p[1])+'" r=".28" fill="#2a2a2e"/>').join('')+
   '<path d="M'+(x1+dx)+','+(y0+dy)+' L'+(x1+dx)+','+(y1+dy)+'" stroke="#ffd08a" stroke-width=".45" stroke-opacity=".55"/>'+
   '<path d="M'+(x0+dx)+','+(y0+dy)+' L'+(x1+dx)+','+(y0+dy)+'" stroke="#ffe0b0" stroke-width=".3" stroke-opacity=".45"/>';
 })();
 LAYERS[31]={
  sky(th){
   let st='';for(let i=0;i<26;i++)st+='<circle cx="'+f1(R(i+3)*800)+'" cy="'+f1(4+R(i+40)*84)+'" r="'+f2(.3+R(i+80)*.7)+'" data-i="'+i+'"/>';
   // 쟁반이 기울 때 오른쪽 아래 귀퉁이가 비지 않도록 깊은 물빛으로 깔아 둠
   return '<g class="pu-stars">'+st+'</g><rect x="0" y="146" width="800" height="60" fill="'+th.seaBottom+'"/>';
  },
  under(th){
   const n=N();let sh='';for(let i=0;i<10;i++)sh+='<path/>';
   return '<defs>'+(n?n.pattern('puSheen','pu-sheen',{size:256,cell:42,oct:4,rgb:[246,200,255],lo:.58,hi:.93,stretch:[3.4,1],seed:71},360,70):'')+
     '<linearGradient id="puCrateFace" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#5a3a1e"/><stop offset=".6" stop-color="#8a5c32"/><stop offset="1" stop-color="#a87444"/></linearGradient>'+
     '<linearGradient id="puCrateTop" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#8a6036"/><stop offset="1" stop-color="#c89058"/></linearGradient></defs>'+
    '<g class="pu-under">'+(n?'<g class="pu-a"><rect x="-200" y="124" width="1600" height="90" fill="url(#puSheen)" opacity=".24" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="pu-run">'+sh+'</g></g>';
  },
  surface(th){return '<g class="pu-surf"><g class="pu-crate">'+CRATE+'</g></g>';},
  paint(el,c){
   const {t,a,surf}=c,T=tilt31(t),rot='rotate('+f2(T.ang)+' 400 '+c.SEA+')';
   // 하늘을 뺀 물 쪽 전부를 같은 축으로 기울임(물 끝 · 안개 · 물 · 물결 · 배 · 물마루 · 물 위아래 경계)
   const set=(sel,keep)=>el.querySelectorAll(sel).forEach(e=>{const base=keep?(e.getAttribute('data-tf')!=null?e.getAttribute('data-tf'):''):'';e.setAttribute('transform',rot+(base?' '+base:''));});
   ['.lfx-horizon','.lfx-water','.lfx-fars','.lfx-glint','.lfx-ripples','.lfx-wake','.lfx-crest','.lfx-clip-above','.lfx-clip-below','.pu-under'].forEach(s=>set(s));
   el.querySelectorAll('rect[fill="url(#lfxHatch)"]').forEach(e=>e.setAttribute('transform',rot));
   el.querySelectorAll('.lfx-mist rect').forEach(e=>e.setAttribute('transform',rot));
   ['.lfx-boat','.lfx-reflection'].forEach(s=>{const e=el.querySelector(s);if(!e)return;const tf=e.getAttribute('transform')||'';e.setAttribute('transform',rot+' '+tf);});
   // 기울 때 물결 빛이 낮은 쪽(왼쪽)으로 쏠림
   const A=el.querySelector('.pu-a');if(A)A.setAttribute('transform','translate('+f1(-((t*3)%360)-T.lift*46)+' '+f1(Math.sin(t*.4)*1.2)+')');
   el.querySelectorAll('.pu-run path').forEach((p,i)=>{const per=4.6+i%3,ph=((t+i*1.13)/per)%1,cyc=Math.floor((t+i*1.13)/per),x=110+((cyc*163+i*211)%580)-T.lift*38*ph,y=surf(x,t,a)+3+(i%4)*8.5,w=10+(i%3)*9;
    let d='';for(let s=0;s<=6;s++){const xx=x-w+s*w/3;d+=(s?' L':'M')+f1(xx)+','+f1(surf(xx,t,a)+3+(i%4)*8.5);}
    p.setAttribute('d',d);p.style.opacity=(Math.sin(Math.PI*ph)*.5).toFixed(3);});
   el.querySelectorAll('.pu-stars circle').forEach(e=>{const i=+e.dataset.i;e.style.opacity=(.3+.5*Math.abs(Math.sin(t*(.3+R(i+9)*.5)+i))).toFixed(2);});
   // 궤짝: 배와 함께 기울고, 갑판 위에서 낮은 쪽으로 조금 미끄러졌다 돌아옴
   const cr=el.querySelector('.pu-crate');if(cr)cr.setAttribute('transform',rot+' '+boatTf(c)+' translate('+f2(-T.lift*2.1)+' 0)');
  }
 };

 /* ───────── 21-32 · 노을빛 호수 ─────────
    「물이 노을빛이다. 해가 뱃머리 앞 물 끝에 반쯤 걸려 있다. 그 아래로 물빛이 갈리는 선이 보인다. 노를 한 번 저었다. 선이 한 번 멀어졌다.」
    · 물: 노을빛. 해 아래로 금빛 물비늘 기둥.
    · 해: 뱃머리 앞(오른쪽) 물 끝에 반쯤 걸린 해. 엷은 구름 띠가 가로지름.
    · 선: 해 아래 물 위로 물빛이 갈리는 선(선 너머는 더 짙은 자줏빛 노을 물). 배가 저어 오는 동안 조금씩 물러난다.
    · 노: 배가 도착한 뒤 작살잡이가 노를 한 번 젓는다(물에 넣고 → 당기고 → 빼냄). 그 한 번에 선이 한 번 멀어진다. */
 THEMES[32]={
  skyTop:'#160c1c',skyMid:'#5a2a38',skyHorizon:'#e8844c',moon:'#ff9a5a',
  seaTop:'#e8925a',seaMid:'#9a4a3a',seaBottom:'#2a1018',
  crest:'#ffdcae',swell:'#e8a070',hatch:'#ffe4c4',boat:'#0a0506',rim:'#f4b48a',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.7,drift:.3
 };
 const SUN={x:494,r:16};   // 화면에 보이는 범위(휴대폰 x 267~533)를 넘지 않는 뱃머리 앞
 function stroke32(ta){   // 노 한 번: 0 준비 → 넣기 → 당기기 → 빼기 → 내려놓기
  if(ta<0)return null;
  const k=(a,b)=>sm((ta-a)/(b-a));
  const show=k(0,.5);
  let bx,by,hx;
  if(ta<1.1){const u=k(.2,1.1);bx=60;by=-4+u*16;hx=36;}            // 노깃을 앞쪽 물에 넣음
  else if(ta<2.5){const u=k(1.1,2.5);bx=60-u*54;by=12;hx=36-u*10;} // 물을 뒤로 당김
  else if(ta<3.0){const u=k(2.5,3.0);bx=6-u*6;by=12-u*16;hx=26;}   // 물에서 빼냄
  else{const u=k(3.0,4.2);bx=0+u*-10;by=-4-u*4.2;hx=26+u*6;}         // 갑판 위로 눕힘
  return {show,bx,by,hx,hy:-21+(ta>3?k(3,4.2)*12.6:0),drive:ta>1.1&&ta<2.5,catchK:ta>.9&&ta<1.5?(ta-.9)/.6:-1,relK:ta>2.5&&ta<3.3?(ta-2.5)/.8:-1};
 }
 LAYERS[32]={
  sky(th){
   let cloud='';for(let i=0;i<3;i++)cloud+='<path class="sg-cl" data-i="'+i+'"/>';
   return '<defs><radialGradient id="sgSun" cx=".5" cy=".55" r=".5"><stop stop-color="#fff6d0"/><stop offset=".55" stop-color="#ffc862"/><stop offset=".85" stop-color="#ff8a40"/><stop offset="1" stop-color="#f06a34"/></radialGradient>'+
     '<radialGradient id="sgHalo"><stop stop-color="#ffb060" stop-opacity=".55"/><stop offset=".25" stop-color="#ff9050" stop-opacity=".22"/><stop offset=".6" stop-color="#e86a40" stop-opacity=".07"/><stop offset="1" stop-color="#e86a40" stop-opacity="0"/></radialGradient>'+
     '</defs>'+
    '<ellipse cx="'+SUN.x+'" cy="'+f1(EDGE(SUN.x))+'" rx="170" ry="64" fill="url(#sgHalo)"/>'+
    '<circle class="sg-sun" cx="'+SUN.x+'" cy="'+f1(EDGE(SUN.x)+1)+'" r="'+SUN.r+'" fill="url(#sgSun)"/>'+
    '<g class="sg-clouds">'+cloud+'</g>';
  },
  under(th){
   let gl='';for(let i=0;i<34;i++)gl+='<path/>';
   return '<defs><linearGradient id="sgFar" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#5a1e44" stop-opacity=".0"/><stop offset=".04" stop-color="#5a1e44" stop-opacity=".62"/><stop offset="1" stop-color="#3a0e30" stop-opacity=".72"/></linearGradient></defs>'+
    '<g clip-path="url(#lfxBelow)"><path class="sg-far" fill="url(#sgFar)"/><path class="sg-seam-glow"/><path class="sg-seam"/></g>'+
    '<g class="sg-col">'+gl+'</g>';
  },
  surface(th){
   let sp='';for(let i=0;i<9;i++)sp+='<circle r=".7"/>';
   return '<g clip-path="url(#lfxAbove)"><g class="sg-oar"><path class="sg-shaft"/><path class="sg-blade"/></g></g>'+
    '<g clip-path="url(#lfxBelow)"><g class="sg-oar-under"><path class="sg-shaft"/><path class="sg-blade"/></g></g>'+
    '<path class="sg-ring"/><g class="sg-spray">'+sp+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c,ta=arrived(c);
   // 해: 물 끝 바로 위만 보이도록(반쯤 걸림)
   el.querySelectorAll('.sg-cl').forEach(p=>{const i=+p.dataset.i,y=EDGE(SUN.x)-9-i*7-R(i)*3,x0=SUN.x-70-R(i+5)*60+Math.sin(t*.04+i)*5,w=80+R(i+9)*70,th=1.4+R(i+2)*1.6;
    p.setAttribute('d','M'+f1(x0)+','+f1(y)+' C'+f1(x0+w*.2)+','+f1(y-th)+' '+f1(x0+w*.55)+','+f1(y-th*1.5)+' '+f1(x0+w*.75)+','+f1(y-th*.6)+' Q'+f1(x0+w*.9)+','+f1(y-th*.2)+' '+f1(x0+w)+','+f1(y+.2)+' C'+f1(x0+w*.6)+','+f1(y+th*.8)+' '+f1(x0+w*.3)+','+f1(y+th*.7)+' '+f1(x0)+','+f1(y)+' Z');});
   // 물빛이 갈리는 선: 배가 저어 오는 동안 조금씩 물러나고, 노 한 번에 한 번 더 멀어짐
   const st=stroke32(ta),push=ta<0?0:sm((ta-1.25)/1.9)*30;
   const sx=SUN.x-30+30*c.enter+push*.75;
   const top0=surf(sx,t,a),seamAt=y=>sx+(y-top0)*.42+Math.sin(y*.21+t*.8)*.8;   // 물 끝에서 보는 쪽으로 내려올수록 바깥으로 벌어짐(원근)
   let seam='',glow='';for(let y=top0;y<=204;y+=4){const x=seamAt(y);seam+=(seam?' L':'M')+f1(x)+','+f1(y);}
   el.querySelector('.sg-seam').setAttribute('d',seam);el.querySelector('.sg-seam-glow').setAttribute('d',seam);
   el.querySelector('.sg-far').setAttribute('d',seam+' L820,204 L820,'+f1(top0-8)+' Z');
   // 해 아래 물비늘 기둥: 물 끝에서 가늘고 보는 쪽으로 넓어짐, 선 너머에서는 붉게 가라앉음
   el.querySelectorAll('.sg-col path').forEach((p,i)=>{const per=1.3+(i%5)*.35,ph=((t+i*.37)/per)%1,cyc=Math.floor((t+i*.37)/per),top=surf(SUN.x,t,a),dd=R(i+cyc*3),y=top+2.5+dd*dd*68,spread=3+(y-top)*.55,
     x=SUN.x+(R(i*2+cyc*7)-.5)*2*spread,w=1.5+(y-top)*.09+R(i+cyc)*2,k=Math.sin(Math.PI*ph);
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' L'+f1(x+w)+','+f1(y)+' L'+f1(x+w*.7)+','+f1(y+.6)+' L'+f1(x-w*.7)+','+f1(y+.6)+' Z');
    p.style.opacity=(k*(x>seamAt(y)?.35:.85)).toFixed(3);p.style.fill=x>seamAt(y)?'#ff9a6a':'#fff0c0';});
   // 노
   const ups=[el.querySelector('.sg-oar'),el.querySelector('.sg-oar-under')];
   if(!st||st.show<=0){ups.forEach(g=>g&&(g.style.opacity='0'));}else{
    const H=toWorld(c,[st.hx,st.hy]),B=toWorld(c,[st.bx,st.by]),ang=Math.atan2(B[1]-H[1],B[0]-H[0]);
    const len=Math.hypot(B[0]-H[0],B[1]-H[1]),ux=Math.cos(ang),uy=Math.sin(ang),nx=-uy,ny=ux,bl=8*c.s,bw=1.7*c.s;
    const sx0=H[0]-ux*2.5,sy0=H[1]-uy*2.5,bx0=B[0]-ux*bl,by0=B[1]-uy*bl;
    const shaft='M'+f1(sx0)+','+f1(sy0)+' L'+f1(bx0)+','+f1(by0);
    const blade='M'+f1(bx0+nx*.5)+','+f1(by0+ny*.5)+' Q'+f1(bx0+ux*bl*.5+nx*bw*1.4)+','+f1(by0+uy*bl*.5+ny*bw*1.4)+' '+f1(B[0])+','+f1(B[1])+' Q'+f1(bx0+ux*bl*.5-nx*bw*1.4)+','+f1(by0+uy*bl*.5-ny*bw*1.4)+' '+f1(bx0-nx*.5)+','+f1(by0-ny*.5)+' Z';
    ups.forEach((g,i)=>{if(!g)return;g.style.opacity=(i?.45*st.show:st.show).toFixed(3);g.querySelector('.sg-shaft').setAttribute('d',shaft);g.querySelector('.sg-blade').setAttribute('d',blade);});
    // 노깃이 물을 가를 때의 물결 · 물보라
    const ring=el.querySelector('.sg-ring'),wl=surf(B[0],t,a);
    if(st.drive||st.catchK>=0){const w=6+(st.drive?4:st.catchK*6);ring.setAttribute('d','M'+f1(B[0]-w)+','+f1(wl+1.2)+' Q'+f1(B[0])+','+f1(wl-1.4)+' '+f1(B[0]+w)+','+f1(wl+1.2));ring.style.opacity=(st.drive?.6:.6*(1-st.catchK)).toFixed(2);}else ring.style.opacity='0';
    el.querySelectorAll('.sg-spray circle').forEach((d,i)=>{const k=st.relK;if(k<0||k>1){d.style.opacity='0';return;}
     const vx=(R(i)-.6)*14,vy=6+R(i+4)*8,x=B[0]+vx*k,y=wl-(vy*k-9*k*k)*1.2;d.setAttribute('cx',f1(x));d.setAttribute('cy',f1(y));d.style.opacity=((1-k)*.85).toFixed(2);});
   }
  }
 };

 /* ───────── 21-33 · 민트빛 호수 ─────────
    「물이 민트빛으로 일렁인다. 바람이 없다. 물 위엔 우리 배뿐이다. 그런데 어디선가 물결이 밀려와 뱃전을 친다.」
    · 물: 민트빛, 물속 빛 무늬가 느리게 일렁인다. 바람이 없어 수면 자체는 잔잔하다(너울 약하게).
    · 물 위엔 배뿐: 다른 것은 그리지 않는다.
    · 물결: 배가 도착한 뒤, 아무것도 없는 앞쪽(오른쪽)에서 물결이 밀려와 뱃전을 친다(배가 들썩이고 뱃전에 물보라). */
 THEMES[33]={
  skyTop:'#040b0a',skyMid:'#0f2e29',skyHorizon:'#3a7a6a',moon:'#e0fff4',
  seaTop:'#7cd8bc',seaMid:'#2c8a76',seaBottom:'#082822',
  crest:'#ecfff8',swell:'#8ae2c8',hatch:'#f0fff8',boat:'#030807',rim:'#a8e0d0',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.32,drift:.25
 };
 const W33={every:6.2,speed:112,from:640,front:13,back:34,h:5.2};
 function waves33(c){
  const ta=arrived(c);if(ta<0)return [];
  const out=[];const n=Math.floor(ta/W33.every);
  for(let k=Math.max(0,n-2);k<=n;k++){const t0=k*W33.every+.6,dt=ta-t0;if(dt<0)continue;const wx=W33.from-dt*W33.speed;if(wx<-140)continue;
   out.push({k,wx,h:W33.h*(.85+R(k+3)*.3)*Math.min(1,dt/1.2),dt});}
  return out;
 }
 const bump33=(x,w)=>{const d=x-w.wx;return w.h*Math.exp(-Math.pow(d/(d<0?W33.front:W33.back),2));};
 LAYERS[33]={
  under(th){
   const n=N();
   return '<defs>'+(n?n.pattern('mnCau','mn-cau',{size:256,cell:22,oct:3,rgb:[230,255,246],lo:.62,hi:.9,stretch:[2.6,1],seed:83},260,60):'')+
     (n?n.pattern('mnCau2','mn-cau2',{size:256,cell:30,oct:3,rgb:[200,255,236],lo:.6,hi:.9,stretch:[2,1],seed:97},300,70):'')+'</defs>'+
    (n?'<g class="mn-a"><rect x="-300" y="126" width="1700" height="80" fill="url(#mnCau)" opacity=".2" clip-path="url(#lfxBelow)"/></g><g class="mn-b"><rect x="-300" y="126" width="1700" height="80" fill="url(#mnCau2)" opacity=".16" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="mn-fronts"></g>';
  },
  surface(th){let sp='';for(let i=0;i<14;i++)sp+='<ellipse rx=".8" ry=".6"/>';return '<g class="mn-humps"></g><g class="mn-spray">'+sp+'</g><path class="mn-wash"/>';},
  paint(el,c){
   const {t,a,surf}=c;
   const A=el.querySelector('.mn-a'),B=el.querySelector('.mn-b');
   if(A)A.setAttribute('transform','translate('+f1(-((t*6)%260)+Math.sin(t*.5)*6)+' '+f1(Math.sin(t*.7)*1.6)+')');
   if(B)B.setAttribute('transform','translate('+f1(-300+((t*4.4)%300))+' '+f1(Math.cos(t*.6)*1.4)+')');
   const ws=waves33(c);
   // 물마루(배가 탄 수면 위로 지나가는 물결) + 보는 쪽 물 위로 펼쳐진 물결 줄
   const humps=el.querySelector('.mn-humps'),fronts=el.querySelector('.mn-fronts');
   if(humps.childElementCount!==ws.length*2){humps.innerHTML=ws.map(()=>'<path class="mn-hump"/><path class="mn-hcrest"/>').join('');}
   if(fronts.childElementCount!==ws.length*3){fronts.innerHTML=ws.map(()=>'<path/><path/><path/>').join('');}
   ws.forEach((w,i)=>{
    let top='',bot='';for(let x=w.wx-60;x<=w.wx+110;x+=5){const y=surf(x,t,a);top+=(top?' L':'M')+f1(x)+','+f1(y-bump33(x,w));bot=' L'+f1(x)+','+f1(y+1.4)+bot;}
    const hp=humps.children[i*2],hc=humps.children[i*2+1];hp.setAttribute('d',top+bot+' Z');hc.setAttribute('d',top);
    const vis=Math.min(1,w.dt/1.2)*Math.min(1,(w.wx+140)/120);hp.style.opacity=vis.toFixed(2);hc.style.opacity=(vis*.85).toFixed(2);
    for(let j=0;j<3;j++){const p=fronts.children[i*3+j],off=j*15;let d='';
     for(let y=0;y<=64;y+=4){const yy=surf(w.wx,t,a)+3+y,xx=w.wx+off+y*.55-y*y*.004+Math.sin(y*.22+t*1.6+j)*.8;d+=(d?' L':'M')+f1(xx)+','+f1(yy);}
     p.setAttribute('d',d);p.style.opacity=(vis*(.34-j*.1)).toFixed(2);p.style.strokeWidth=(2.6-j*.6).toFixed(1);}
   });
   // 배: 물결이 지날 때 들썩이며 기울어짐
   const boat=el.querySelector('.lfx-boat');let lift=0,slope=0;
   ws.forEach(w=>{lift+=bump33(c.x,w);slope+=(bump33(c.x+12,w)-bump33(c.x-12,w))/24;});
   if(boat&&(lift>.02)){const tf=boat.getAttribute('transform')||'',r=Math.atan(-slope)*180/Math.PI*.9;
    boat.setAttribute('transform','translate(0 '+f2(-lift*.85)+') rotate('+f2(r)+' '+f2(c.x)+' '+f2(c.y)+') '+tf);
    const ref=el.querySelector('.lfx-reflection');if(ref){const rt=ref.getAttribute('transform')||'';ref.setAttribute('transform','translate(0 '+f2(lift*.5)+') rotate('+f2(-r)+' '+f2(c.x)+' '+f2(c.y)+') '+rt);}}
   // 뱃전을 칠 때: 뱃머리 옆에서 물보라가 튀고, 뱃전을 타고 물이 번짐
   const bowX=c.x+46*c.s;let hit=-1;
   ws.forEach(w=>{const ht=(W33.from-(bowX+4))/W33.speed,dt=w.dt-ht;if(dt>=0&&dt<1.4)hit=dt;});
   const wl=surf(bowX,t,a);
   el.querySelectorAll('.mn-spray ellipse').forEach((d,i)=>{if(hit<0){d.style.opacity='0';return;}const k=hit/1.1;if(k>1){d.style.opacity='0';return;}
    const vx=-4-R(i)*16,vy=10+R(i+7)*14,x=bowX+2+vx*k,y=wl-2-(vy*k-17*k*k)*1.1;d.setAttribute('cx',f1(x));d.setAttribute('cy',f1(y));d.setAttribute('rx',f2(.6+R(i+2)*.8));d.style.opacity=((1-k)*.9).toFixed(2);});
   const wash=el.querySelector('.mn-wash');
   if(hit>=0&&hit<1.4){const k=hit/1.4,x0=bowX-4-k*40,x1=bowX+2;wash.setAttribute('d','M'+f1(x0)+','+f1(surf(x0,t,a)-1-2.4*(1-k))+' Q'+f1((x0+x1)/2)+','+f1(wl-4*(1-k))+' '+f1(x1)+','+f1(wl-1));wash.style.opacity=((1-k)*.8).toFixed(2);}else wash.style.opacity='0';
  }
 };

 /* ───────── 21-34 · 새벽빛 호수 ─────────
    「물이 새벽처럼 반짝인다. 물 위에는 손바닥만 한 나무 표식들이 일정한 간격으로 떠 있다. 표식마다 놋쇠 종이 매달렸다.
      물살이 밀려올 때마다 어떤 종은 울고, 어떤 종은 입을 다문다.」
    · 물: 새벽빛(먼동 트는 분홍 · 금빛), 수면이 잘게 반짝인다.
    · 나무 표식: 작은 나무 판에 짧은 기둥과 걸이, 놋쇠 종. 먼 줄 · 가까운 두 줄로 일정한 간격(원근에 따라 크기 · 간격이 줄어듦).
    · 종: 물살이 지나갈 때 표식이 함께 흔들리고, 어떤 종은 크게 흔들리며 추가 드러나고(우는 종), 어떤 종은 매달린 채 가만히 있다(입을 다문 종).
      소리는 그리지 않는다. */
 THEMES[34]={
  skyTop:'#0a1230',skyMid:'#4a4a7a',skyHorizon:'#f2b49c',moon:'#ffe6d4',
  seaTop:'#eac2b6',seaMid:'#8a7898',seaBottom:'#1c1c36',
  crest:'#fff4ec',swell:'#f0d0c8',hatch:'#fff8f0',boat:'#06060c',rim:'#f0d8d0',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.72,drift:.5
 };
 const MARK='<ellipse class="bm-ring" cx="0" cy=".6" rx="9.5" ry="1.4"/>'+
  '<path d="M-7,.2 L7,.2 L6.2,1.5 L-6.2,1.5 Z" fill="#3a2414"/>'+
  '<path d="M-7,.2 L-5.6,-1 L8.2,-1 L7,.2 Z" fill="#a8744a"/><path d="M-4.6,-.5 Q0,-.2 6,-.7" stroke="#6a4424" stroke-width=".25" fill="none"/>'+
  '<rect x="-.65" y="-12" width="1.3" height="11.2" fill="#5a3a20"/><rect x="-.65" y="-12" width=".45" height="11.2" fill="#8a5e36"/>'+
  '<path d="M-.7,-11.6 L5.4,-11.6" stroke="#4a2e18" stroke-width="1"/><path d="M5,-11.6 L5,-10.6" stroke="#2a2a2a" stroke-width=".5"/>'+
  '<g class="bm-bell" transform="translate(5 -10.4)"><g class="bm-sw">'+
   '<path class="bm-clap" d="M0,0 L0,5.6" stroke="#3a2a14" stroke-width=".35"/><circle class="bm-clap" cx="0" cy="5.9" r=".65" fill="#4a3418"/>'+
   '<path d="M-.5,0 Q-.6,-.5 0,-.6 Q.6,-.5 .5,0 Q1.6,.4 1.8,2.4 Q1.9,4.2 2.6,5 L-2.6,5 Q-1.9,4.2 -1.8,2.4 Q-1.6,.4 -.5,0 Z" fill="url(#bmBrass)"/>'+
   '<path d="M-2.6,5 Q0,5.6 2.6,5" stroke="#6a4a18" stroke-width=".4" fill="none"/><path d="M.9,.8 Q1.3,2.4 1.5,4.2" stroke="#fff4c8" stroke-width=".35" stroke-opacity=".7" fill="none"/>'+
  '</g></g>';
 const MROWS=[{dy:2.6,sc:.5,step:46,off:10,layer:'under'},{dy:15,sc:1.05,step:84,off:40,layer:'surface'},{dy:36,sc:1.5,step:128,off:2,layer:'surface'}];
 const MARKS=[];MROWS.forEach((r,ri)=>{for(let x=r.off;x<840;x+=r.step)MARKS.push({x,ri,i:MARKS.length});});
 const markG=(layer)=>MARKS.filter(m=>MROWS[m.ri].layer===layer).map(m=>'<g class="bm" data-i="'+m.i+'"><g class="bm-ref" opacity=".22"><g transform="scale(1 -.55)">'+MARK+'</g></g><g class="bm-up">'+MARK+'</g></g>').join('');
 LAYERS[34]={
  sky(th){
   let st='';for(let i=0;i<18;i++)st+='<circle cx="'+f1(R(i+11)*800)+'" cy="'+f1(4+R(i+31)*40)+'" r="'+f2(.3+R(i+61)*.6)+'" data-i="'+i+'"/>';
   return '<defs><radialGradient id="bmDawn" cx=".5" cy="1" r=".6"><stop stop-color="#ffd8b0" stop-opacity=".55"/><stop offset=".5" stop-color="#f4a890" stop-opacity=".16"/><stop offset="1" stop-color="#f4a890" stop-opacity="0"/></radialGradient></defs>'+
    '<g class="bm-stars">'+st+'</g><ellipse cx="160" cy="120" rx="420" ry="70" fill="url(#bmDawn)"/>';
  },
  under(th){
   let gl='';for(let i=0;i<46;i++)gl+='<ellipse/>';
   return '<defs><linearGradient id="bmBrass" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#5a3c12"/><stop offset=".35" stop-color="#b88a3a"/><stop offset=".62" stop-color="#f0cc78"/><stop offset="1" stop-color="#8a6420"/></linearGradient>'+
     '<radialGradient id="bmSpark"><stop stop-color="#fffaf0" stop-opacity=".95"/><stop offset=".5" stop-color="#ffe4cc" stop-opacity=".35"/><stop offset="1" stop-color="#ffe4cc" stop-opacity="0"/></radialGradient></defs>'+
    '<g class="bm-glit">'+gl+'</g><g class="bm-far">'+markG('under')+'</g>';
  },
  surface(th){return '<g class="bm-near">'+markG('surface')+'</g>';},
  paint(el,c){
   const {t,a,surf}=c;
   el.querySelectorAll('.bm-stars circle').forEach(e=>{const i=+e.dataset.i;e.style.opacity=(.15+.35*Math.abs(Math.sin(t*(.3+R(i)*.4)+i))).toFixed(2);});
   // 새벽빛 물비늘: 짧게 반짝였다 사라짐(보는 쪽으로 갈수록 크게)
   el.querySelectorAll('.bm-glit ellipse').forEach((p,i)=>{const per=.9+(i%6)*.25,ph=((t+i*.29)/per)%1,cyc=Math.floor((t+i*.29)/per),x=10+((cyc*149+i*233)%790),dep=R(i+cyc*5),y=surf(x,t,a)+1+dep*dep*64,k=Math.sin(Math.PI*ph);
    p.setAttribute('cx',f1(x));p.setAttribute('cy',f1(y));p.setAttribute('rx',f1((1+k*3)*(.5+dep)));p.setAttribute('ry',f1((.4+k*.7)*(.5+dep*.6)));p.setAttribute('fill','url(#bmSpark)');p.style.opacity=(k*.95).toFixed(3);});
   // 표식: 물살이 왼쪽에서 오른쪽으로 지나갈 때마다 흔들림. 종마다 그 물살에 우는지(크게 흔들림) 입을 다무는지(가만히 매달림) 다름
   el.querySelectorAll('.bm').forEach(g=>{const m=MARKS[+g.dataset.i],r=MROWS[m.ri],x=m.x+Math.sin(t*.25+m.i)*1.2;
    const ph=t-x/130,P=4.8,cyc=Math.floor(ph/P),loc=ph-cyc*P,env=Math.exp(-loc*1.15),ring=R(m.i*7+cyc*13)<.5;
    const y=surf(x,t,a)+r.dy+Math.sin(t*1.5+m.i)*.35*r.sc-env*Math.sin(Math.min(loc,1)*Math.PI)*1.6*r.sc;
    const rock=env*Math.sin(loc*4.2)*7+Math.sin(t*1.1+m.i)*1.2;
    g.querySelector('.bm-up').setAttribute('transform','translate('+f1(x)+' '+f1(y)+') scale('+r.sc+') rotate('+f2(rock)+')');
    g.querySelector('.bm-ref').setAttribute('transform','translate('+f1(x)+' '+f1(y+1.6*r.sc)+') scale('+r.sc+') rotate('+f2(-rock)+')');
    const sw=ring?env*Math.sin(loc*7.2)*24:-rock*.85+Math.sin(t*.9+m.i)*.6;   // 입 다문 종: 표식과 함께 기울 뿐 스스로 흔들리지 않음
    g.querySelectorAll('.bm-sw').forEach((s,j)=>s.setAttribute('transform','rotate('+f2(j?-sw:sw)+')'));
    const rel=ring?env*(Math.sin(loc*7.2-1.1)*16-Math.sin(loc*7.2)*10):0;   // 추는 종보다 한 박자 늦게 따라감
    g.querySelectorAll('.bm-clap').forEach(cp=>{cp.setAttribute('transform','rotate('+f2(rel)+')');cp.style.opacity=ring&&env>.12?'1':'0';});
   });
  }
 };

 /* ───────── 21-35 · 두 달 호수 ─────────
    「물이 아카시아빛이다. 하늘에도 물에도 똑같은 달이 떠 있다. 어느 쪽이 먼저 떴는지 본 사람이 없다.」
    · 물: 아카시아빛(희고 연한 노란 꽃빛).
    · 두 달: 하늘의 달과 똑같은 달이 물 위에도 떠 있다. 물의 달은 비친 그림자가 아니라 같은 모양 · 같은 방향 · 같은 밝기의 또렷한 달.
      그래서 하늘의 달 바로 아래 물에는 달빛 기둥이 없다. 물의 달은 물 위를 천천히 떠다니고,
      배가 도착한 뒤에는 하늘의 달 바로 아래 자리로 천천히 옮겨 간다. */
 THEMES[35]={
  skyTop:'#04060c',skyMid:'#111a2a',skyHorizon:'#38403a',moon:'#fff8dc',
  seaTop:'#ece4b6',seaMid:'#a8a27a',seaBottom:'#26261a',
  crest:'#fffef0',swell:'#eee8c4',hatch:'#fffff2',boat:'#060604',rim:'#ece8cc',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.55,drift:.35
 };
 const MOON={x:470,y:34,r:15};   // 휴대폰에서도 보이는 자리
 const MOON_ART='<circle r="15" fill="url(#tmDisk)"/>'+
  '<path d="M-6.5,-7.5 Q-3,-9.6 .5,-7.4 Q2.6,-5.2 .4,-3.2 Q-2.6,-1.6 -5.4,-3 Q-8.4,-4.8 -6.5,-7.5 Z" fill="#b8ad84" opacity=".55"/>'+
  '<path d="M2.4,-1.4 Q6.6,-3 9.4,-.6 Q10.8,2.4 8,4 Q4.6,5 2.6,2.6 Q1.2,.6 2.4,-1.4 Z" fill="#b2a67c" opacity=".5"/>'+
  '<path d="M-8.6,2 Q-5.6,.8 -3.4,3 Q-2.4,6.2 -5.6,7.8 Q-9,8 -10,5.2 Q-10.2,3.2 -8.6,2 Z" fill="#bcb088" opacity=".45"/>'+
  '<path d="M-1,6.6 Q1.4,5.6 3.2,7.4 Q3,10 .2,10.4 Q-1.8,9.6 -1,6.6 Z" fill="#bcb088" opacity=".4"/>'+
  '<circle cx="4.6" cy="9.2" r="1.3" fill="none" stroke="#fffbe8" stroke-width=".4" opacity=".7"/><circle cx="4.6" cy="9.2" r=".9" fill="#c8bc92" opacity=".5"/>'+
  '<circle cx="-9.4" cy="-1.6" r=".8" fill="#c4b88e" opacity=".55"/><circle cx="7.6" cy="-7.8" r=".7" fill="#c4b88e" opacity=".5"/>'+
  '<circle r="15" fill="url(#tmLimb)"/>';
 LAYERS[35]={
  sky(th){
   let st='';for(let i=0;i<40;i++)st+='<circle cx="'+f1(R(i+21)*800)+'" cy="'+f1(4+R(i+51)*96)+'" r="'+f2(.3+R(i+91)*.75)+'" data-i="'+i+'"/>';
   return '<defs><radialGradient id="tmDisk" cx=".42" cy=".4" r=".62"><stop stop-color="#fffef4"/><stop offset=".6" stop-color="#f6eecc"/><stop offset="1" stop-color="#ddd1a4"/></radialGradient>'+
     '<radialGradient id="tmLimb" cx=".5" cy=".5" r=".5"><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#5a5030" stop-opacity=".28"/></radialGradient>'+
     '<radialGradient id="tmHalo"><stop stop-color="#fff8dc" stop-opacity=".32"/><stop offset=".3" stop-color="#fff8dc" stop-opacity=".1"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></radialGradient>'+
     '<radialGradient id="tmPool"><stop stop-color="#fffff4" stop-opacity=".55"/><stop offset=".45" stop-color="#fffbe0" stop-opacity=".2"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></radialGradient></defs>'+
    '<g class="tm-stars">'+st+'</g><circle cx="'+MOON.x+'" cy="'+MOON.y+'" r="70" fill="url(#tmHalo)"/>'+
    '<g transform="translate('+MOON.x+' '+MOON.y+')">'+MOON_ART+'</g>';
  },
  under(th){
   let gl='';for(let i=0;i<16;i++)gl+='<path/>';
   return '<g class="tm-gl">'+gl+'</g>'+
    '<g class="tm-wm"><ellipse class="tm-pool" rx="54" ry="16" fill="url(#tmPool)"/><ellipse class="tm-r1" rx="19" ry="3.4"/><ellipse class="tm-r2" rx="24" ry="4.6"/>'+
    '<g class="tm-disk">'+MOON_ART+'</g></g>';
  },
  paint(el,c){
   const {t,a,surf}=c,ta=arrived(c);
   el.querySelectorAll('.tm-stars circle').forEach(e=>{const i=+e.dataset.i;e.style.opacity=(.35+.55*Math.abs(Math.sin(t*(.35+R(i)*.6)+i))).toFixed(2);});
   el.querySelectorAll('.tm-gl path').forEach((p,i)=>{const per=4+i%4,ph=((t+i*.8)/per)%1,cyc=Math.floor((t+i*.8)/per),x=60+((cyc*157+i*199)%680),y=surf(x,t,a)+3+(i%5)*9,w=8+(i%3)*7;
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' Q'+f1(x)+','+f1(y-1)+' '+f1(x+w)+','+f1(y));p.style.opacity=(Math.sin(Math.PI*ph)*.45).toFixed(3);});
   // 물의 달: 떠다니다가, 배가 도착한 뒤 하늘의 달 바로 아래로 천천히 옮겨 감
   const wander=300+Math.sin(t*.06)*16,go=ta<0?0:sm((ta-1)/14),x=wander+(MOON.x-wander)*go;
   const y=surf(x,t,a)+36+Math.sin(t*.9)*.5;
   const wm=el.querySelector('.tm-wm');wm.setAttribute('transform','translate('+f1(x)+' '+f1(y)+')');
   const r1=el.querySelector('.tm-r1'),r2=el.querySelector('.tm-r2'),k=(t*.35)%1;
   r1.setAttribute('rx',f1(17+k*10));r1.setAttribute('ry',f1(4+k*2.4));r1.setAttribute('cy','0');r1.style.opacity=((1-k)*.5).toFixed(2);
   const k2=(k+.5)%1;r2.setAttribute('rx',f1(17+k2*10));r2.setAttribute('ry',f1(4+k2*2.4));r2.setAttribute('cy','0');r2.style.opacity=((1-k2)*.5).toFixed(2);
   
  }
 };

 const css=
  '.lakefx[data-lake="31"]{background:#0a0610;border-color:#6a3a7e}.lakefx[data-lake="31"] .lfx-top{color:#f0d8f8}'+
  '.lakefx .pu-stars circle{fill:#f4e4ff}.lakefx .pu-run path{fill:#fae0ff}'+
  '.lakefx[data-lake="32"]{background:#160c14;border-color:#a85a3a}.lakefx[data-lake="32"] .lfx-top{color:#ffe0c4}'+
  '.lakefx .sg-cl{fill:#4a1e30;opacity:.42;filter:url(#lfxSoft)}.lakefx .sg-seam{fill:none;stroke:#ffe2b8;stroke-width:.8;stroke-opacity:.75}.lakefx .sg-seam-glow{fill:none;stroke:#ffb880;stroke-width:4;stroke-opacity:.14}'+
  '.lakefx .sg-shaft{fill:none;stroke:#8a5a34;stroke-width:1.5;stroke-linecap:round}.lakefx .sg-blade{fill:#9a6a3e;stroke:#ffd0a0;stroke-width:.35;stroke-opacity:.7}'+
  '.lakefx .sg-ring{fill:none;stroke:#ffe4c0;stroke-width:.9;stroke-linecap:round}.lakefx .sg-spray circle{fill:#ffe8c8}'+
  '.lakefx[data-lake="33"]{background:#040b0a;border-color:#3a8a74}.lakefx[data-lake="33"] .lfx-top{color:#e0fff4}'+
  '.lakefx .mn-hump{fill:#6ccaae}.lakefx .mn-hcrest{fill:none;stroke:#f0fff8;stroke-width:1.2;stroke-linecap:round;stroke-opacity:.8}'+
  '.lakefx .mn-fronts path{fill:none;stroke:#dcfff2;stroke-linecap:round;filter:url(#lfxSoft)}.lakefx .mn-spray ellipse{fill:#f0fff8}.lakefx .mn-wash{fill:none;stroke:#f0fff8;stroke-width:1.1;stroke-linecap:round}'+
  '.lakefx[data-lake="34"]{background:#0a1028;border-color:#a88a9a}.lakefx[data-lake="34"] .lfx-top{color:#fff0e8}'+
  '.lakefx .bm-stars circle{fill:#ffffff}.lakefx .bm-glit ellipse{mix-blend-mode:screen}.lakefx .bm-ring{fill:none;stroke:#fff4ec;stroke-width:.35;stroke-opacity:.5}'+
  '.lakefx[data-lake="35"]{background:#04060c;border-color:#8a8660}.lakefx[data-lake="35"] .lfx-top{color:#fffbe0}'+
  '.lakefx .tm-stars circle{fill:#fffdf0}.lakefx .tm-gl path{fill:none;stroke:#fffdf0;stroke-width:.9;stroke-linecap:round}'+
  '.lakefx .tm-r1,.lakefx .tm-r2{fill:none;stroke:#fffef4;stroke-width:.5}';
 const st=document.createElement('style');st.id='lake-themes-v025h';st.textContent=css;document.head.appendChild(st);
})();

/* Great Lake v0.2.5 · 호수별 진입 장면 테마 (21-36 ~ 21-40)
   진입 묘사에서 구체적인 것만 그린다(소리처럼 보이지 않는 것은 그리지 않음).
   배가 도착한 뒤에야 있어야 할 것은 도착한 뒤에 나타낸다.
   화면에 보이는 가로 범위: PC 약 x 205~595, 휴대폰 약 x 267~533 (viewBox 800). */
(function(){
 'use strict';
 const FX=window.GREAT_LAKE_FX;if(!FX||!FX.themes||!FX.layers)return;
 const THEMES=FX.themes,LAYERS=FX.layers,N=()=>window.FxNoise;
 const f1=n=>n.toFixed(1),f2=n=>n.toFixed(2),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=k=>{k=cl(k,0,1);return k*k*(3-2*k);};
 const R=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 const toWorld=(c,p)=>{const r=c.roll*Math.PI/180;return [c.x+c.s*(p[0]*Math.cos(r)-p[1]*Math.sin(r)),c.y+c.s*(p[0]*Math.sin(r)+p[1]*Math.cos(r))];};
 const arrived=c=>{const A=FX.ENTER_SECONDS||8;return c.t<A?-1:c.t-A;};
 const LAMP=[51,-18.5];

 /* ───────── 21-36 · 메아리 호수 ─────────
    「물이 푸크시아빛이다. 사방이 트여 있는데 물 끝이 보이지 않는다. 배가 나아가지 못하고 물 위에서 천천히 돈다. 뱃전에 손이 닿자 작은 소리가 물 위로 멀리 퍼진다.」
    · 물: 푸크시아빛. 물 끝(수평선)이 없다 — 물빛이 그대로 하늘로 번져 올라가 어디서 끝나는지 보이지 않는다.
    · 배: 도착한 뒤 더 나아가지 못하고 제자리에서 천천히 돈다(뱃머리가 이쪽 → 정면 → 반대쪽으로 돌아감).
    · 소리는 그리지 않는다. */
 THEMES[36]={
  skyTop:'#120414',skyMid:'#4a1240',skyHorizon:'#b23a8a',moon:'#ffd0f0',
  seaTop:'#b8408e',seaMid:'#6a1a56',seaBottom:'#1c0418',
  crest:'#ffd8f2',swell:'#c85aa0',hatch:'#ffe4f6',boat:'#0a0208',rim:'#e8a8d4',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.55,drift:.15
 };
 LAYERS[36]={
  sky(th){return '<defs><linearGradient id="ecFog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b23a8a" stop-opacity="0"/><stop offset=".5" stop-color="#b8408e" stop-opacity=".85"/><stop offset=".7" stop-color="#b8408e" stop-opacity=".6"/><stop offset="1" stop-color="#b8408e" stop-opacity="0"/></linearGradient></defs>';},
  under(th){
   const n=N();let gl='';for(let i=0;i<14;i++)gl+='<path/>';
   return '<defs>'+(n?n.pattern('ecSheen','ec-sheen',{size:256,cell:46,oct:4,rgb:[255,200,240],lo:.6,hi:.93,stretch:[3.4,1],seed:113},360,70):'')+'</defs>'+
    (n?'<g class="ec-a"><rect x="-300" y="126" width="1700" height="80" fill="url(#ecSheen)" opacity=".2" clip-path="url(#lfxBelow)"/></g>':'')+'<g class="ec-gl">'+gl+'</g>'+
    // 물 끝을 지움: 배 뒤쪽(먼 쪽) 수면 선 위아래로 물빛이 하늘과 이어지는 띠
    '<rect class="ec-fog" x="-20" y="96" width="840" height="44" fill="url(#ecFog)"/>';
  },
  paint(el,c){
   const {t,a,surf}=c,ta=arrived(c);
   const A=el.querySelector('.ec-a');if(A)A.setAttribute('transform','translate('+f1(-((t*2.4)%360))+' 0)');
   el.querySelectorAll('.ec-gl path').forEach((p,i)=>{const per=4.4+i%3,ph=((t+i*1.07)/per)%1,cyc=Math.floor((t+i*1.07)/per),x=120+((cyc*151+i*223)%560),y=surf(x,t,a)+6+(i%5)*9,w=9+(i%3)*8;
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' Q'+f1(x)+','+f1(y-1)+' '+f1(x+w)+','+f1(y));p.style.opacity=(Math.sin(Math.PI*ph)*.4).toFixed(3);});
   // 안개 띠는 배보다 뒤(먼 쪽)만 덮도록 수면 선 위쪽에 맞춤
   const fog=el.querySelector('.ec-fog');if(fog)fog.setAttribute('y',f1(surf(400,t,a)-30));
   // 제자리 회전: 도착 뒤 천천히 돌기 시작해 한 바퀴에 약 26초
   if(ta<0)return;
   const th=.242*(ta-1.6*(1-Math.exp(-ta/1.6))),cs=Math.cos(th),k=(cs<0?-1:1)*Math.max(.14,Math.abs(cs));
   const boat=el.querySelector('.lfx-boat'),ref=el.querySelector('.lfx-reflection');
   if(boat)boat.setAttribute('transform',(boat.getAttribute('transform')||'')+' scale('+f2(k)+' 1)');
   if(ref)ref.setAttribute('transform',(ref.getAttribute('transform')||'')+' scale('+f2(k)+' 1)');
   const g=el.querySelector('.lfx-glint');if(g){const lx=toWorld(c,[LAMP[0]*k,LAMP[1]])[0];g.setAttribute('cx',f1(lx));g.setAttribute('cy',f1(surf(lx,t,a)+6));}
  }
 };

 /* ───────── 21-37 · 진달래빛 호수 ─────────
    「물이 진달래빛이다. 어디선가 아이 같은 목소리가 웃는다. 목소리 주인은 어디에도 보이지 않는다.」
    · 그리는 것: 진달래빛 물(분홍 자줏빛, 꽃잎처럼 맑은 결)뿐.
    · 그리지 않는 것: 웃음소리(소리), 목소리의 주인(보이지 않음). */
 THEMES[37]={
  skyTop:'#0c0410',skyMid:'#2a0e26',skyHorizon:'#6a2a52',moon:'#ffd8ec',
  seaTop:'#e6649e',seaMid:'#9a2a62',seaBottom:'#24061a',
  crest:'#ffe0ee',swell:'#f088b8',hatch:'#ffe8f2',boat:'#0a0306',rim:'#f0b0d0',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.8,drift:.6
 };
 LAYERS[37]={
  under(th){
   const n=N();let sh='';for(let i=0;i<12;i++)sh+='<path/>';
   return '<defs>'+(n?n.pattern('jdA','jd-a',{size:256,cell:38,oct:4,rgb:[255,206,230],lo:.58,hi:.92,stretch:[3,1],seed:131},340,70):'')+
     (n?n.pattern('jdB','jd-b',{size:256,cell:64,oct:3,rgb:[90,10,50],lo:.45,hi:.9,stretch:[2.2,1],seed:149},320,70):'')+'</defs>'+
    (n?'<g class="jd-a"><rect x="-300" y="126" width="1700" height="80" fill="url(#jdA)" opacity=".24" clip-path="url(#lfxBelow)"/></g><g class="jd-b"><rect x="-300" y="126" width="1700" height="80" fill="url(#jdB)" opacity=".4" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="jd-sh">'+sh+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const A=el.querySelector('.jd-a'),B=el.querySelector('.jd-b');
   if(A)A.setAttribute('transform','translate('+f1(-((t*4.2)%340))+' '+f1(Math.sin(t*.35)*1.4)+')');
   if(B)B.setAttribute('transform','translate('+f1(-320+((t*2.2)%320))+' 0)');
   el.querySelectorAll('.jd-sh path').forEach((p,i)=>{const per=5+i%3,ph=((t+i*1.31)/per)%1,cyc=Math.floor((t+i*1.31)/per),x=110+((cyc*157+i*211)%580),w=10+(i%3)*9,dy=3+(i%4)*9;
    let d='',e='';for(let s=0;s<=6;s++){const xx=x-w+s*w/3,yy=surf(xx,t,a)+dy;d+=(s?' L':'M')+f1(xx)+','+f1(yy);e=' L'+f1(xx)+','+f1(yy+1.1)+e;}
    p.setAttribute('d',d+e+'Z');p.style.opacity=(Math.sin(Math.PI*ph)*.5).toFixed(3);});
  }
 };

 /* ───────── 21-38 · 흐린 호수 ─────────
    「물이 온통 흐린빛이다. 앞쪽에 그물 하나가 떨어진다. 던진 배는 보이지 않는다.」
    · 물 · 하늘: 온통 흐린 잿빛(구름 낀 하늘, 탁한 물).
    · 그물: 배가 도착한 뒤 뱃머리 앞쪽 하늘에서 둥근 투망이 펼쳐지며 떨어진다(가장자리에 추).
      물에 닿으면 물보라와 둥근 물살이 퍼지고, 그물은 추부터 천천히 가라앉는다.
    · 던진 배와 던진 줄은 그리지 않는다(보이지 않음). */
 THEMES[38]={
  skyTop:'#1a1c1c',skyMid:'#3a3e3c',skyHorizon:'#6a6e68',moon:'#c8ccc4',
  seaTop:'#8a8e84',seaMid:'#4e524a',seaBottom:'#161814',
  crest:'#d8dcd2',swell:'#9a9e94',hatch:'#e4e8de',boat:'#08090a',rim:'#b4b8ae',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.65,drift:.4
 };
 const NET={x:470,start:.9,land:2.5,r:30};
 function netGeom(c){
  const ta=arrived(c);if(ta<NET.start)return null;
  const {t,a,surf}=c,fly=sm((ta-NET.start)/(NET.land-NET.start)),landed=ta>=NET.land,after=landed?ta-NET.land:0;
  const x0=640,y0=-20,x1=NET.x,y1=surf(NET.x,t,a)+7;
  const x=x0+(x1-x0)*fly,y=y0+(y1-y0)*fly-Math.sin(fly*Math.PI)*26;
  const open=landed?1:.12+.88*sm((ta-NET.start-.15)/1.1);
  const rx=NET.r*open,ry=rx*(landed?.2:.2+.32*(1-fly));
  const crown=landed?Math.max(0,3.2-after*1.1):(4+10*(1-open));   // 가운데(줄 매는 곳)가 위로 솟은 종 모양 → 내려앉으며 평평해짐
  const sink=landed?sm(after/11):0, sag=landed?Math.min(6,after*1.4):0;
  return {x,y,rx,ry,crown,sink,sag,landed,after,open};
 }
 LAYERS[38]={
  sky(th){
   const n=N();
   return '<defs>'+(n?n.pattern('hrCl','hr-cl',{size:256,cell:70,oct:5,rgb:[200,204,196],lo:.42,hi:.9,stretch:[3.6,1],seed:163},520,110):'')+
     (n?n.pattern('hrCl2','hr-cl2',{size:256,cell:90,oct:4,rgb:[40,44,42],lo:.4,hi:.9,stretch:[3,1],seed:173},620,120):'')+'</defs>'+
    (n?'<g class="hr-a"><rect x="-400" y="0" width="1800" height="122" fill="url(#hrCl)" opacity=".34"/></g><g class="hr-b"><rect x="-400" y="0" width="1800" height="122" fill="url(#hrCl2)" opacity=".4"/></g>':'');
  },
  under(th){
   const n=N();let rp='';for(let i=0;i<3;i++)rp+='<ellipse class="hr-rip"/>';
   return '<defs>'+(n?n.pattern('hrSilt','hr-silt',{size:256,cell:34,oct:4,rgb:[200,200,184],lo:.55,hi:.92,stretch:[2.4,1],seed:181},300,70):'')+'</defs>'+
    (n?'<g class="hr-s"><rect x="-300" y="126" width="1700" height="80" fill="url(#hrSilt)" opacity=".22" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="hr-rips">'+rp+'</g>';
  },
  surface(th){
   let w='';for(let i=0;i<16;i++)w+='<circle r=".95"/>';let sp='';for(let i=0;i<12;i++)sp+='<ellipse rx=".8" ry=".6"/>';
   return '<g class="hr-net"><path class="hr-mesh"/><path class="hr-rim"/><g class="hr-w">'+w+'</g></g><g class="hr-spray">'+sp+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const A=el.querySelector('.hr-a'),B=el.querySelector('.hr-b'),S=el.querySelector('.hr-s');
   if(A)A.setAttribute('transform','translate('+f1(-((t*1.6)%520))+' 0)');if(B)B.setAttribute('transform','translate('+f1(-620+((t*1.1)%620))+' 0)');
   if(S)S.setAttribute('transform','translate('+f1(-((t*2)%300))+' 0)');
   const g=netGeom(c),net=el.querySelector('.hr-net');
   if(!g){net.style.opacity='0';el.querySelectorAll('.hr-rip,.hr-spray ellipse').forEach(e=>e.style.opacity='0');return;}
   net.style.opacity=(Math.min(1,(arrived(c)-NET.start)*4)*(1-g.sink*.85)).toFixed(3);
   // 그물: 가운데(정수리)에서 가장자리로 뻗은 날줄 16 + 둘레 고리 3겹, 추는 가장자리에
   const RAD=16,rim=[],cx=g.x,cyc=g.y-g.crown;
   for(let i=0;i<RAD;i++){const an=i/RAD*Math.PI*2+t*.05*(g.landed?0:1)+(g.landed?0:Math.sin(t*3)*.04);const wob=g.landed?0:Math.sin(t*6+i)*.8;
    rim.push([g.x+Math.cos(an)*g.rx,g.y+Math.sin(an)*g.ry+g.sag*(.5+.5*Math.sin(an))+wob]);}
   let d='';rim.forEach(p=>{d+='M'+f1(cx)+','+f1(cyc)+' L'+f1(p[0])+','+f1(p[1]);});
   [.36,.68].forEach(u=>{rim.forEach((p,i)=>{const x=cx+(p[0]-cx)*u,y=cyc+(p[1]-cyc)*u-(g.crown*.25*Math.sin(u*Math.PI));d+=(i?' L':' M')+f1(x)+','+f1(y);});d+=' Z';});
   el.querySelector('.hr-mesh').setAttribute('d',d);
   let rd='';rim.forEach((p,i)=>rd+=(i?' L':'M')+f1(p[0])+','+f1(p[1]));el.querySelector('.hr-rim').setAttribute('d',rd+' Z');
   el.querySelectorAll('.hr-w circle').forEach((w,i)=>{const p=rim[i];w.setAttribute('cx',f1(p[0]));w.setAttribute('cy',f1(p[1]+.6));w.style.opacity=g.landed?(1-sm(g.after/4)).toFixed(2):'1';});
   // 물에 닿은 자리: 물보라 · 둥글게 퍼지는 물살
   const wl=surf(NET.x,t,a)+7;
   el.querySelectorAll('.hr-spray ellipse').forEach((p,i)=>{const k=g.landed?g.after/1:2;if(k>1){p.style.opacity='0';return;}
    const an=R(i)*Math.PI*2,sp=10+R(i+5)*18,x=NET.x+Math.cos(an)*sp*k*1.4,y=wl-(8+R(i+9)*10)*k+16*k*k+Math.sin(an)*3*k;p.setAttribute('cx',f1(x));p.setAttribute('cy',f1(y));p.style.opacity=((1-k)*.85).toFixed(2);});
   el.querySelectorAll('.hr-rip').forEach((p,i)=>{if(!g.landed){p.style.opacity='0';return;}const k=((g.after-i*.9)/5);if(k<0||k>1){p.style.opacity='0';return;}
    p.setAttribute('cx',f1(NET.x));p.setAttribute('cy',f1(wl+1));p.setAttribute('rx',f1(NET.r+k*70));p.setAttribute('ry',f1(NET.r*.2+k*13));p.style.opacity=((1-k)*.55).toFixed(2);});
  }
 };

 /* ───────── 21-39 · 춘유록빛 호수 ─────────
    「물이 춘유록빛이다. 물 위에 유리병이 하나씩 떠 있다. 어째선지 병은 모두 비어 있고, 물결에 천천히 흔들린다.」
    · 물: 춘유록빛(봄 버들잎 같은 연둣빛).
    · 유리병: 모양이 서로 다른 빈 유리병이 띄엄띄엄 하나씩 떠 있다(마개는 닫힘). 속이 비어 투명하고, 물에 잠긴 아랫부분만 물빛에 흐려진다.
      물결에 천천히 흔들리며 까딱인다. */
 THEMES[39]={
  skyTop:'#080c04',skyMid:'#1e2a10',skyHorizon:'#5a7030',moon:'#f0ffd0',
  seaTop:'#b4cc66',seaMid:'#6a8a2e',seaBottom:'#141e06',
  crest:'#f4ffd8',swell:'#c4dc80',hatch:'#f8ffe4',boat:'#060904',rim:'#d0e4a0',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.75,drift:.55
 };
 const GLASS='fill="url(#byGlass)" stroke="#f8ffe8" stroke-opacity=".9" stroke-width=".45"';
 const BOTTLE={   // 눕거나 기운 채 떠 있는 빈 병(원점 = 물에 닿는 중심)
  wine:'<path d="M-14,-3.2 Q-14,-6 -11,-6 L3,-6 Q6,-6 8,-3.4 L12,-2.4 L16,-2.4 L16,1 L12,1 L8,2 Q6,4.4 3,4.4 L-11,4.4 Q-14,4.4 -14,1.6 Z" '+GLASS+'/><rect x="16" y="-2.6" width="3.2" height="3.8" rx=".6" fill="#a87a4a"/><path d="M-11,-4.6 L4,-4.6" stroke="#ffffff" stroke-opacity=".75" stroke-width=".7" stroke-linecap="round"/><path d="M9,-2.6 L14,-1.8" stroke="#fff" stroke-opacity=".5" stroke-width=".4"/>',
  flask:'<circle cx="0" cy="-2" r="6.2" '+GLASS+'/><path d="M-1.8,-8 L-1.8,-12 L1.8,-12 L1.8,-8" '+GLASS+'/><rect x="-2.2" y="-14.4" width="4.4" height="2.6" rx=".5" fill="#9a6e40"/><path d="M-3.8,-5.6 Q-4.6,-3 -3.4,-.6" stroke="#fff" stroke-opacity=".8" stroke-width=".7" fill="none" stroke-linecap="round"/>',
  vial:'<path d="M-8,-1.8 L5,-1.8 L6.4,-1.2 L8,-1.2 L8,1.4 L6.4,1.4 L5,2 L-8,2 Q-9,2 -9,.1 Q-9,-1.8 -8,-1.8 Z" '+GLASS+'/><rect x="8" y="-1.6" width="2.6" height="3.2" rx=".5" fill="#b08452"/><path d="M-7,-1 L4,-1" stroke="#fff" stroke-opacity=".7" stroke-width=".5"/>',
  square:'<path d="M-9,-5 L5,-5 L7,-3 L10,-3 L10,1.4 L7,1.4 L5,3.4 L-9,3.4 Z" '+GLASS+'/><path d="M-9,-5 L-7,-6.4 L6,-6.4 L5,-5" fill="#e8ffd0" fill-opacity=".25" stroke="#f6ffe4" stroke-opacity=".5" stroke-width=".3"/><rect x="10" y="-3.2" width="3" height="4.8" rx=".5" fill="#8a6038"/><path d="M-7.6,-3.8 L-7.6,2.2" stroke="#fff" stroke-opacity=".6" stroke-width=".6"/>',
  round:'<ellipse cx="-2" cy="-.6" rx="8.4" ry="5.4" '+GLASS+'/><path d="M6,-2.2 L11,-2.2 L11,1 L6,1" '+GLASS+'/><rect x="11" y="-2.6" width="2.6" height="4" rx=".5" fill="#a07448"/><path d="M-7,-3.6 Q-3,-5.6 1,-4.8" stroke="#fff" stroke-opacity=".8" stroke-width=".6" fill="none" stroke-linecap="round"/>'
 };
 const BOTTLES=[ // [모양, x, 깊이(수면 선 아래), 크기, 기울기, 층]
  ['wine',300,17,1.4,-8,'s'],['flask',470,24,1.35,4,'s'],['vial',414,42,1.7,6,'s'],['square',252,46,1.8,-4,'s'],['round',522,13,1.25,-6,'s'],
  ['vial',344,2.4,.7,3,'u'],['flask',446,2.2,.68,-5,'u'],['wine',508,2.6,.72,8,'u'],['round',284,2.4,.66,4,'u']];
 const bottleG=L=>BOTTLES.map((B,i)=>B[5]!==L?'':'<g class="by" data-i="'+i+'"><ellipse class="by-ring"/><g class="by-pos">'+
   '<g clip-path="url(#byUnder)" opacity=".55"><g class="by-rot">'+BOTTLE[B[0]]+'</g></g>'+
   '<rect x="-20" y="0" width="40" height="12" fill="url(#byTint)" clip-path="url(#byUnder)"/>'+
   '<g clip-path="url(#byOver)"><g class="by-rot">'+BOTTLE[B[0]]+'</g></g></g></g>').join('');
 LAYERS[39]={
  under(th){
   const n=N();let gl='';for(let i=0;i<14;i++)gl+='<path/>';
   return '<defs><linearGradient id="byGlass" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f4ffe0" stop-opacity=".42"/><stop offset=".5" stop-color="#d8f0b0" stop-opacity=".16"/><stop offset="1" stop-color="#a8c870" stop-opacity=".3"/></linearGradient>'+
     '<linearGradient id="byTint" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7a9a3a" stop-opacity=".0"/><stop offset=".3" stop-color="#7a9a3a" stop-opacity=".28"/><stop offset="1" stop-color="#5a7a24" stop-opacity=".1"/></linearGradient>'+
     '<clipPath id="byOver"><rect x="-30" y="-30" width="60" height="30.4"/></clipPath><clipPath id="byUnder"><rect x="-30" y=".4" width="60" height="30"/></clipPath>'+
     (n?n.pattern('byA','by-a',{size:256,cell:40,oct:4,rgb:[240,255,200],lo:.6,hi:.92,stretch:[3,1],seed:191},320,70):'')+'</defs>'+
    (n?'<g class="by-a"><rect x="-300" y="126" width="1700" height="80" fill="url(#byA)" opacity=".22" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="by-gl">'+gl+'</g><g class="by-far">'+bottleG('u')+'</g>';
  },
  surface(th){return '<g class="by-near">'+bottleG('s')+'</g>';},
  paint(el,c){
   const {t,a,surf}=c;
   const A=el.querySelector('.by-a');if(A)A.setAttribute('transform','translate('+f1(-((t*3.4)%320))+' '+f1(Math.sin(t*.4)*1.2)+')');
   el.querySelectorAll('.by-gl path').forEach((p,i)=>{const per=4.4+i%3,ph=((t+i*1.17)/per)%1,cyc=Math.floor((t+i*1.17)/per),x=120+((cyc*163+i*199)%560),y=surf(x,t,a)+4+(i%5)*9,w=9+(i%3)*8;
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' Q'+f1(x)+','+f1(y-1)+' '+f1(x+w)+','+f1(y));p.style.opacity=(Math.sin(Math.PI*ph)*.45).toFixed(3);});
   el.querySelectorAll('.by').forEach(g=>{const B=BOTTLES[+g.dataset.i],[kind,bx,dep,sc,tilt]=B,i=+g.dataset.i;
    const x=bx+Math.sin(t*.16+i*1.7)*4,y=surf(x,t,a)+dep+Math.sin(t*1.3+i)*.5*sc;
    const slope=(surf(x+10,t,a)-surf(x-10,t,a))/20,rock=tilt+Math.atan(slope)*57*.8+Math.sin(t*.9+i*2)*4;
    g.querySelector('.by-pos').setAttribute('transform','translate('+f1(x)+' '+f1(y)+') scale('+f2(sc)+')');
    g.querySelectorAll('.by-rot').forEach(r=>r.setAttribute('transform','rotate('+f2(rock)+')'));
    const ring=g.querySelector('.by-ring');ring.setAttribute('cx',f1(x));ring.setAttribute('cy',f1(y+.6*sc));ring.setAttribute('rx',f1((13+Math.sin(t*1.6+i)*1.4)*sc));ring.setAttribute('ry',f1(1.6*sc));
   });
  }
 };

 /* ───────── 21-40 · 두 배가 떠다니는 호수 ─────────
    「평범한 아이보리색 물에 두 배가 떠 있다. 두 배의 양 끝에는 거대한 U자 형태의 굽쇠가 달려 있다. 저곳을 통과하려 하자 점점 두 배가 가까워진다.」
    · 물: 평범한 아이보리색.
    · 두 배: 사람 없는 커다란 배 두 척이 우리 배가 지나갈 물길 양옆(먼 쪽 · 가까운 쪽)에 떠 있다.
      각 배의 이물과 고물에 배보다 높은 U자 굽쇠가 하나씩 세워져 있다.
    · 가까워짐: 우리 배가 두 배 사이로 들어서려 할 때부터 두 배가 양옆에서 천천히 다가온다(먼 배는 커지며 다가오고, 가까운 배는 물러나듯 좁혀 옴). */
 THEMES[40]={
  skyTop:'#0e0d0b',skyMid:'#2e2b24',skyHorizon:'#7a7260',moon:'#fff8e8',
  seaTop:'#ece2c8',seaMid:'#a89c80',seaBottom:'#2a261c',
  crest:'#fffaf0',swell:'#f0e8d4',hatch:'#fffcf4',boat:'#070604',rim:'#e8dcc4',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.6,drift:.15
 };
 const FORK=(x)=>'<g transform="translate('+x+' -13)">'+
  '<rect x="-2.6" y="-18" width="5.2" height="18" fill="url(#tsSteel)"/><rect x="-4.4" y="-2" width="8.8" height="3" fill="#2a2822"/>'+
  '<path d="M-12,-74 L-12,-30 Q-12,-17 0,-17 Q12,-17 12,-30 L12,-74 L7.4,-74 L7.4,-30 Q7.4,-21.6 0,-21.6 Q-7.4,-21.6 -7.4,-30 L-7.4,-74 Z" fill="url(#tsSteel)" stroke="#d8d4c8" stroke-opacity=".35" stroke-width=".5"/>'+
  '<path d="M-10.6,-72 L-10.6,-31" stroke="#f4f0e4" stroke-opacity=".45" stroke-width=".8"/><path d="M8.6,-72 L8.6,-31" stroke="#f4f0e4" stroke-opacity=".25" stroke-width=".6"/>'+
  '<rect x="-12.4" y="-76" width="5.4" height="2.4" fill="#4a463c"/><rect x="7" y="-76" width="5.4" height="2.4" fill="#4a463c"/></g>';
 const SHIP='<path d="M-92,-14 L84,-14 Q96,-15 100,-22 L98,-12 Q92,6 72,8 L-74,8 Q-90,6 -94,-6 Z" fill="url(#tsHull)"/>'+
  '<path d="M-92,-14 L84,-14 Q96,-15 100,-22" fill="none" stroke="#e8dcc4" stroke-opacity=".35" stroke-width=".8"/>'+
  '<path d="M-90,-7 L94,-7 M-84,0 L90,0" stroke="#000" stroke-opacity=".35" stroke-width=".6"/>'+
  [-60,-30,0,30,60].map(x=>'<path d="M'+x+',-14 L'+x+',7" stroke="#000" stroke-opacity=".2" stroke-width=".5"/>').join('')+
  '<rect x="-30" y="-26" width="42" height="12" rx="1.5" fill="#17150f"/><rect x="-26" y="-23" width="6" height="4" fill="#2e2b22"/><rect x="-14" y="-23" width="6" height="4" fill="#2e2b22"/><rect x="-2" y="-23" width="6" height="4" fill="#2e2b22"/>'+
  '<path d="M-88,-14 L-88,-20 L80,-20 L80,-14" fill="none" stroke="#3a362c" stroke-width=".9"/>'+FORK(-80)+FORK(84);
 LAYERS[40]={
  under(th){
   const n=N();let gl='';for(let i=0;i<12;i++)gl+='<path/>';
   return '<defs><linearGradient id="tsSteel" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#3a3a36"/><stop offset=".3" stop-color="#8a8a82"/><stop offset=".55" stop-color="#c8c6bc"/><stop offset="1" stop-color="#4a4a44"/></linearGradient>'+
     '<linearGradient id="tsHull" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2a2620"/><stop offset="1" stop-color="#0c0a08"/></linearGradient>'+
     '<linearGradient id="tsHaze" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7a7260" stop-opacity=".0"/><stop offset="1" stop-color="#7a7260" stop-opacity=".0"/></linearGradient>'+
     (n?n.pattern('tsA','ts-a',{size:256,cell:40,oct:4,rgb:[255,250,236],lo:.6,hi:.92,stretch:[3,1],seed:211},320,70):'')+'</defs>'+
    (n?'<g class="ts-a"><rect x="-300" y="126" width="1700" height="80" fill="url(#tsA)" opacity=".2" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="ts-gl">'+gl+'</g><g class="ts-far"><g class="ts-ship">'+SHIP+'</g></g>';
  },
  surface(th){return '<g class="ts-near"><g class="ts-ref" opacity=".18"><g transform="scale(1 -.6)">'+SHIP+'</g></g><ellipse class="ts-ring"/><g class="ts-ship">'+SHIP+'</g></g>';},
  paint(el,c){
   const {t,a,surf}=c,ta=arrived(c);
   const A=el.querySelector('.ts-a');if(A)A.setAttribute('transform','translate('+f1(-((t*3)%320))+' 0)');
   el.querySelectorAll('.ts-gl path').forEach((p,i)=>{const per=4.6+i%3,ph=((t+i*1.13)/per)%1,cyc=Math.floor((t+i*1.13)/per),x=120+((cyc*157+i*211)%560),y=surf(x,t,a)+5+(i%5)*9,w=9+(i%3)*8;
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' Q'+f1(x)+','+f1(y-1)+' '+f1(x+w)+','+f1(y));p.style.opacity=(Math.sin(Math.PI*ph)*.4).toFixed(3);});
   // 들어서려 할 때(진입 후반)부터 다가오기 시작, 도착 뒤에도 천천히 계속 좁혀 옴
   const k=sm((c.enter-.62)/.38)*.3+(ta>0?sm(ta/14)*.7:0);
   const X=384;
   const far=el.querySelector('.ts-far .ts-ship'),fs=.58+k*.2,fx=X+Math.sin(t*.13)*3,fy=surf(fx,t,a)+1.5+Math.sin(t*.8)*.4;
   far.setAttribute('transform','translate('+f1(fx)+' '+f1(fy)+') rotate('+f2(Math.sin(t*.7)*.6)+') scale('+f2(fs)+')');
   el.querySelector('.ts-far').style.opacity=(.62+k*.3).toFixed(2);
   const ns=1.2-k*.16,nx=X-4+Math.sin(t*.11+1)*3,ny=surf(nx,t,a)+38-k*22+Math.sin(t*.75+1)*.5,nr=Math.sin(t*.6+1)*.5;
   el.querySelector('.ts-near .ts-ship').setAttribute('transform','translate('+f1(nx)+' '+f1(ny)+') rotate('+f2(nr)+') scale('+f2(ns)+')');
   el.querySelector('.ts-ref').setAttribute('transform','translate('+f1(nx)+' '+f1(ny+5*ns)+') rotate('+f2(-nr)+') scale('+f2(ns)+')');
   const ring=el.querySelector('.ts-ring');ring.setAttribute('cx',f1(nx+4));ring.setAttribute('cy',f1(ny+7*ns));ring.setAttribute('rx',f1(104*ns));ring.setAttribute('ry',f1(3*ns));
  }
 };

 const css=
  '.lakefx[data-lake="36"]{background:#12040f;border-color:#a83a80}.lakefx[data-lake="36"] .lfx-top{color:#ffd8f2}'+
  '.lakefx[data-lake="36"] .lfx-horizon,.lakefx[data-lake="36"] .lfx-fars{display:none}.lakefx[data-lake="36"] .lfx-crest{stroke-opacity:.07}.lakefx .ec-gl path{fill:none;stroke:#ffd8f2;stroke-width:.9;stroke-linecap:round}'+
  '.lakefx[data-lake="37"]{background:#0c0410;border-color:#c85a90}.lakefx[data-lake="37"] .lfx-top{color:#ffe0ee}.lakefx .jd-sh path{fill:#ffd8ea}'+
  '.lakefx[data-lake="38"]{background:#141614;border-color:#6a6e66}.lakefx[data-lake="38"] .lfx-top{color:#e4e8de}'+
  '.lakefx .hr-mesh{fill:none;stroke:#e4e0cc;stroke-width:.45;stroke-opacity:.8}.lakefx .hr-rim{fill:#d8d4c0;fill-opacity:.05;stroke:#f0ecdc;stroke-width:.8;stroke-opacity:.85}'+
  '.lakefx .hr-w circle{fill:#2e302c;stroke:#9a9c94;stroke-width:.25}.lakefx .hr-spray ellipse{fill:#e8ece2}.lakefx .hr-rip{fill:none;stroke:#e4e8de;stroke-width:.7}'+
  '.lakefx[data-lake="39"]{background:#0a0e06;border-color:#8aa848}.lakefx[data-lake="39"] .lfx-top{color:#f0ffd8}'+
  '.lakefx .by-gl path{fill:none;stroke:#f4ffd8;stroke-width:.9;stroke-linecap:round}.lakefx .by-ring{fill:none;stroke:#f4ffe0;stroke-width:.4;stroke-opacity:.5}'+
  '.lakefx[data-lake="40"]{background:#0e0d0b;border-color:#a89c80}.lakefx[data-lake="40"] .lfx-top{color:#fff6e4}'+
  '.lakefx .ts-gl path{fill:none;stroke:#fffaf0;stroke-width:.9;stroke-linecap:round}.lakefx .ts-ring{fill:none;stroke:#fffaf0;stroke-width:.6;stroke-opacity:.4}';
 const st=document.createElement('style');st.id='lake-themes-v025i';st.textContent=css;document.head.appendChild(st);
})();

/* Great Lake v0.2.5 · 호수별 진입 장면 테마 (21-41 ~ 21-45)
   진입 묘사에서 구체적인 것만 그린다(소리처럼 보이지 않는 것은 그리지 않음).
   배가 도착한 뒤에야 있어야 할 것은 도착한 뒤에 나타낸다.
   화면에 보이는 가로 범위: PC 약 x 205~595, 휴대폰 약 x 267~533 (viewBox 800). */
(function(){
 'use strict';
 const FX=window.GREAT_LAKE_FX;if(!FX||!FX.themes||!FX.layers)return;
 const THEMES=FX.themes,LAYERS=FX.layers,N=()=>window.FxNoise;
 const f1=n=>n.toFixed(1),f2=n=>n.toFixed(2),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=k=>{k=cl(k,0,1);return k*k*(3-2*k);};
 const R=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 const toWorld=(c,p)=>{const r=c.roll*Math.PI/180;return [c.x+c.s*(p[0]*Math.cos(r)-p[1]*Math.sin(r)),c.y+c.s*(p[0]*Math.sin(r)+p[1]*Math.cos(r))];};
 const arrived=c=>{const A=FX.ENTER_SECONDS||8;return c.t<A?-1:c.t-A;};

 /* ───────── 21-41 · 비추는 호수 ─────────
    「물이 거울처럼 배와 선원의 얼굴을 비춘다. 끝이 깨지고 손잡이에 흰 천이 감긴 노가 손에서 미끄러진다.
      노는 물속으로 사라졌는데, 수면에 비친 손은 여전히 노를 쥐고 있다. 이내 물 밑에서 다른 노들이 밀려 올라온다.」
    · 물: 거울처럼 또렷하게 배와 선원을 거꾸로 비춤.
    · 노: 배가 도착한 뒤 선원이 쥔 노(끝이 갈라짐 · 손잡이에 흰 천)가 손에서 미끄러져 물속으로 사라진다.
      물에 비친 모습에서는 노가 여전히 손에 쥐어져 있다.
    · 다른 노들: 그 뒤 배 둘레 물 밑에서 노들이 하나씩 밀려 올라와 비스듬히 떠오른다. */
 THEMES[41]={
  skyTop:'#06080a',skyMid:'#151b20',skyHorizon:'#3a454e',moon:'#e8eef2',
  seaTop:'#8e9aa2',seaMid:'#4a565e',seaBottom:'#121618',
  crest:'#f0f6fa',swell:'#a8b4bc',hatch:'#ffffff',boat:'#050607',rim:'#c8d2d8',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.35,drift:.3
 };
 // 노(배 기준 좌표에서 손잡이가 원점, +x 방향으로 뻗음): 흰 천 감긴 손잡이 · 자루 · 끝이 갈라진 노깃
 // 빠뜨린 노: 이번 항해에서 정해진 {끝}(갈라진 · 깨진 · 둥글게 닳은 · 멀쩡한)과 {천}(검은 · 붉은 · 흰 · 푸른)대로 그린다
 const CLOTHC={'검은':['#1e1e22','#4a4a52'],'붉은':['#b8323a','#7a1c22'],'흰':['#e8e4da','#b8b2a4'],'푸른':['#2d5fc0','#1c3a7a']};
 const myOar=()=>{let v=null;try{v=typeof state!=='undefined'&&state.lakeStory&&state.lakeStory.vars;}catch(e){}
  const end=v&&v['끝']||'갈라진',cl=v&&CLOTHC[v['천']]?v['천']:'흰';return {end,cloth:cl};};
 const OAR=(o,dark)=>{const cc=o&&o.cloth?CLOTHC[o.cloth]:null,end=o&&o.end;
  const bl=end==='둥글게 닳은'?'<path d="M42,-1.2 L48,-3.6 L57,-3.6 Q63,-3.2 63,0 Q63,3.2 57,3.6 L48,3.6 L42,1.2 Z" fill="'+(dark?'#4a3420':'#9a7044')+'"/>'
   :end==='깨진'?'<path d="M42,-1.2 L48,-3.6 L60,-3.6 L61.4,-1.6 L59,-.6 L61.6,.8 L58.4,1.6 L59.4,3.6 L48,3.6 L42,1.2 Z" fill="'+(dark?'#4a3420':'#9a7044')+'"/><path d="M60,-3.6 L61.4,-1.6 L59,-.6 L61.6,.8 L58.4,1.6 L59.4,3.6" fill="none" stroke="#e8d0a8" stroke-width=".35"/>'
   :'<path d="M42,-1.2 L48,-3.6 L60,-3.6 Q63,-2 63,0 Q63,2 60,3.6 L48,3.6 L42,1.2 Z" fill="'+(dark?'#4a3420':'#9a7044')+'"/>';
  return '<rect x="-1" y="-1.15" width="44" height="2.3" rx="1" fill="'+(dark?'#3e2c1a':'#8a6440')+'"/><rect x="-1" y="-1.15" width="44" height=".7" fill="#9a7448" opacity=".7"/>'+
  (cc?'<rect x="0" y="-1.7" width="8" height="3.4" rx="1.2" fill="'+cc[0]+'"/><path d="M1.5,-1.7 L3,1.7 M4,-1.7 L5.5,1.7 M6.5,-1.7 L7.8,1.7" stroke="'+cc[1]+'" stroke-width=".35"/>':'<rect x="0" y="-1.4" width="6" height="2.8" rx="1.1" fill="#3a2614"/>')+
  bl+(end==='갈라진'?'<path d="M63,0 L55,-.4 L52.5,0 L55,.4 Z" fill="#141414"/>':'')+'<path d="M48,-3.6 L'+(end==='둥글게 닳은'?'57':'60')+',-3.6" stroke="#b08860" stroke-width=".4"/>';};
 const HAND=[31,-22],HOLD=58;   // 쥔 손 · 노 기울기(도)
 const RISE=[[262,30,-64,1.2],[318,46,-72,1.5],[452,38,-58,1.3],[500,22,-70,1.05],[548,50,-62,1.45],[402,58,-76,1.6]];   // [x, 수면 아래 깊이, 각도, 크기]
 LAYERS[41]={
  under(th){
   let rs='';RISE.forEach((r,i)=>rs+='<g class="rf-rise" data-i="'+i+'"><g class="rf-pos"><g clip-path="url(#rfAbove)"><g class="rf-oar">'+OAR({end:R(i)<.4?'갈라진':R(i+3)<.5?'둥글게 닳은':'멀쩡한'},true)+'</g></g></g><ellipse class="rf-ring"/></g>');
   return '<defs><clipPath id="rfAbove"><rect x="-120" y="-120" width="240" height="120.5"/></clipPath></defs><g class="rf-rises">'+rs+'</g>';
  },
  surface(th){
   const o=myOar();
   // 물에 비친 노는 배의 비친 모습보다 위에 그려야 보임(물 아래만)
   return '<g clip-path="url(#lfxBelow)"><g class="rf-ref" opacity=".85"><g class="rf-ref-oar">'+OAR(o)+'</g></g></g><g clip-path="url(#lfxAbove)"><g class="rf-held">'+OAR(o)+'</g></g>'+
    '<g clip-path="url(#lfxBelow)"><g class="rf-sink" opacity=".35">'+OAR(o)+'</g></g><ellipse class="rf-slipring"/>';
  },
  paint(el,c){
   const {t,a,surf}=c,ta=arrived(c);
   const held=el.querySelector('.rf-held'),sink=el.querySelector('.rf-sink'),ref=el.querySelector('.rf-ref'),refOar=el.querySelector('.rf-ref-oar');
   // 물에 비친 노: 비친 손에 늘 쥐어져 있음(도착 뒤 나타나 그대로 남음)
   const show=ta<0?0:sm(ta/.5);
   ref.setAttribute('transform','translate('+f2(c.x)+' '+f2(c.y+1.5)+') rotate('+f2(-c.roll)+') scale('+c.s+' '+f2(-c.s*.8)+')');
   refOar.setAttribute('transform','translate('+HAND[0]+' '+HAND[1]+') rotate('+(180-HOLD)+')');refOar.style.opacity=show.toFixed(2);
   // 실제 노: 쥐고 있다가 미끄러져 물속으로
   const slip=ta<0?0:sm((ta-2.6)/1.7);   // 한동안 쥐고 있다가 미끄러짐
   const tf='translate('+f2(c.x)+' '+f2(c.y)+') rotate('+f2(c.roll)+') scale('+c.s+') translate('+HAND[0]+' '+HAND[1]+') rotate('+f1(180-HOLD-slip*10)+') translate('+f1(slip*58)+' 0)';
   held.setAttribute('transform',tf);sink.setAttribute('transform',tf);
   held.style.opacity=(show*(1-sm((ta-3.9)/.4))).toFixed(2);sink.style.opacity=(show*.35*(1-sm((ta-4.1)/.8))).toFixed(2);
   const sr=el.querySelector('.rf-slipring'),hp=toWorld(c,[HAND[0]-22,8]);const rk=(ta-3.3)/1.6;
   if(rk>0&&rk<1){sr.setAttribute('cx',f1(hp[0]));sr.setAttribute('cy',f1(surf(hp[0],t,a)+1));sr.setAttribute('rx',f1(4+rk*20));sr.setAttribute('ry',f1(1+rk*3));sr.style.opacity=((1-rk)*.6).toFixed(2);}else sr.style.opacity='0';
   // 다른 노들이 물 밑에서 밀려 올라옴
   el.querySelectorAll('.rf-rise').forEach(g=>{const i=+g.dataset.i,[x0,dep,ang,sc]=RISE[i],st=5.6+i*.9,k=ta<0?0:sm((ta-st)/2.2);
    if(k<=0){g.style.opacity='0';return;}g.style.opacity='1';
    const x=x0+Math.sin(t*.4+i)*2,y=surf(x,t,a)+dep*.5+Math.sin(t*1.3+i)*.6,len=(1-k)*60;
    g.querySelector('.rf-pos').setAttribute('transform','translate('+f1(x)+' '+f1(y)+')');
    g.querySelector('.rf-oar').setAttribute('transform','rotate('+f1(ang+Math.sin(t*.9+i)*2)+') scale('+f2(sc)+') translate('+f1(-30-len)+' 0)');
    const rg=g.querySelector('.rf-ring');rg.setAttribute('cx',f1(x));rg.setAttribute('cy',f1(y+.5));rg.setAttribute('rx',f1((5+k*6+Math.sin(t*2+i))*sc));rg.setAttribute('ry',f1(1.3*sc));rg.style.opacity=(.5*k).toFixed(2);
   });
  }
 };

 /* ───────── 21-42 · 부표 호수 ─────────
    「물이 버찌빛이다. 물 너머로 부표가 줄지어 떠 있다. 부표는 붉은 것도 있고 흰 것도 있다.」
    · 물: 버찌빛(검붉은 자줏빛).
    · 부표: 물 너머(먼 줄)와 그 앞줄에 일정하게 줄지어 뜬 기둥 부표. 붉은 것과 흰 것이 섞여 있고, 물결에 따라 까딱인다. */
 THEMES[42]={
  skyTop:'#080406',skyMid:'#1e0a14',skyHorizon:'#4a1a2a',moon:'#f4d8e0',
  seaTop:'#7e1c36',seaMid:'#480c1e',seaBottom:'#120206',
  crest:'#f8d0dc',swell:'#9a2c48',hatch:'#ffe0e8',boat:'#070204',rim:'#e0a8b8',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.75,drift:.5
 };
 const BUOY=red=>{const m=red?'#c4243a':'#e6e2da',d=red?'#7a1222':'#9a968e',l=red?'#ff6a78':'#ffffff';
  return '<ellipse class="by-wl" cx="0" cy=".3" rx="6.5" ry="1.1"/>'+
   '<path d="M-3.4,0 L-3,-11 L3,-11 L3.4,0 Z" fill="'+m+'"/><path d="M1,-11 L1.4,0 L3.4,0 L3,-11 Z" fill="'+d+'" opacity=".7"/>'+
   '<path d="M-3.2,-5 L3.2,-5 L3.2,-3.4 L-3.2,-3.4 Z" fill="'+(red?'#e6e2da':'#c4243a')+'"/>'+
   '<path d="M-3,-11 L0,-17 L3,-11 Z" fill="'+m+'"/><path d="M0,-17 L3,-11 L1.2,-11 Z" fill="'+d+'" opacity=".6"/>'+
   '<path d="M-2.4,-10 L-2.2,-1" stroke="'+l+'" stroke-width=".5" opacity=".6"/><path d="M0,-17 L0,-19.5" stroke="#2a2a2a" stroke-width=".5"/>';};
 const BROWS=[{dy:2.4,sc:.42,step:34,off:6,layer:'under'},{dy:13,sc:.78,step:62,off:24,layer:'surface'}];
 const BUOYS=[];BROWS.forEach((r,ri)=>{for(let x=r.off;x<840;x+=r.step)BUOYS.push({x,ri,red:R(x*.7+ri*31)<.5,i:BUOYS.length});});
 const buoyG=L=>BUOYS.filter(b=>BROWS[b.ri].layer===L).map(b=>'<g class="bu" data-i="'+b.i+'"><g class="bu-ref" opacity=".25"><g transform="scale(1 -.6)">'+BUOY(b.red)+'</g></g><g class="bu-up">'+BUOY(b.red)+'</g></g>').join('');
 LAYERS[42]={
  under(th){
   const n=N();let gl='';for(let i=0;i<12;i++)gl+='<path/>';
   return '<defs>'+(n?n.pattern('buA','bu-a',{size:256,cell:40,oct:4,rgb:[255,190,210],lo:.6,hi:.92,stretch:[3,1],seed:223},320,70):'')+'</defs>'+
    (n?'<g class="bu-a"><rect x="-300" y="126" width="1700" height="80" fill="url(#buA)" opacity=".18" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g class="bu-gl">'+gl+'</g><g class="bu-far">'+buoyG('under')+'</g>';
  },
  surface(th){return '<g class="bu-near">'+buoyG('surface')+'</g>';},
  paint(el,c){
   const {t,a,surf}=c;
   const A=el.querySelector('.bu-a');if(A)A.setAttribute('transform','translate('+f1(-((t*3)%320))+' 0)');
   el.querySelectorAll('.bu-gl path').forEach((p,i)=>{const per=4.6+i%3,ph=((t+i*1.13)/per)%1,cyc=Math.floor((t+i*1.13)/per),x=120+((cyc*157+i*211)%560),y=surf(x,t,a)+5+(i%5)*9,w=9+(i%3)*8;
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' Q'+f1(x)+','+f1(y-1)+' '+f1(x+w)+','+f1(y));p.style.opacity=(Math.sin(Math.PI*ph)*.45).toFixed(3);});
   el.querySelectorAll('.bu').forEach(g=>{const b=BUOYS[+g.dataset.i],r=BROWS[b.ri],x=b.x+Math.sin(t*.2+b.i)*1.2;
    const y=surf(x,t,a)+r.dy+Math.sin(t*1.6+b.i*1.3)*.5*r.sc,slope=(surf(x+8,t,a)-surf(x-8,t,a))/16,tilt=Math.atan(slope)*57*.9+Math.sin(t*1.2+b.i*2)*5;
    g.querySelector('.bu-up').setAttribute('transform','translate('+f1(x)+' '+f1(y)+') scale('+r.sc+') rotate('+f2(tilt)+')');
    g.querySelector('.bu-ref').setAttribute('transform','translate('+f1(x)+' '+f1(y+1.2*r.sc)+') scale('+r.sc+') rotate('+f2(-tilt)+')');});
  }
 };

 /* ───────── 21-43 · 황갈빛 호수 ─────────
    「물이 황갈빛 흙처럼 탁하다. 배에 묶인 밧줄이 물속으로 늘어져 있다. 끝에 무엇이 달려 있는지 아무도 모른다.」
    · 물: 흙탕처럼 탁한 황갈빛(떠도는 흙 결).
    · 밧줄: 고물 쪽 말뚝에 묶여 뱃전을 넘어 물속으로 늘어진 밧줄. 배가 들어오는 동안은 뒤로 끌리고, 멈추면 아래로 처진다.
      물속으로 들어간 부분은 흙탕에 묻혀 금세 보이지 않는다(끝은 그리지 않음). */
 THEMES[43]={
  skyTop:'#0a0805',skyMid:'#241a0e',skyHorizon:'#5a4426',moon:'#f4e2c4',
  seaTop:'#9a7a46',seaMid:'#5c4220',seaBottom:'#1a1006',
  crest:'#f0dcb4',swell:'#ac8a56',hatch:'#fff0d4',boat:'#070503',rim:'#d8bc94',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.7,drift:.4
 };
 LAYERS[43]={
  under(th){
   const n=N();
   return '<defs>'+(n?n.pattern('rpSilt','rp-silt',{size:256,cell:36,oct:4,rgb:[230,200,150],lo:.55,hi:.92,stretch:[2.6,1],seed:229},300,70):'')+
     (n?n.pattern('rpMud','rp-mud',{size:256,cell:70,oct:3,rgb:[50,32,12],lo:.45,hi:.9,stretch:[2.2,1],seed:233},340,70):'')+
     '<linearGradient id="rpFade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="1"/></linearGradient></defs>'+
    (n?'<g class="rp-a"><rect x="-300" y="126" width="1700" height="80" fill="url(#rpSilt)" opacity=".26" clip-path="url(#lfxBelow)"/></g><g class="rp-b"><rect x="-300" y="126" width="1700" height="80" fill="url(#rpMud)" opacity=".45" clip-path="url(#lfxBelow)"/></g>':'')+
    '<g clip-path="url(#lfxBelow)"><path class="rp-under"/><path class="rp-under hi"/></g>';
  },
  surface(th){return '<path class="rp-rope"/><path class="rp-rope hi"/><path class="rp-knot"/><ellipse class="rp-ring"/>';},
  paint(el,c){
   const {t,a,surf}=c;
   const A=el.querySelector('.rp-a'),B=el.querySelector('.rp-b');if(A)A.setAttribute('transform','translate('+f1(-((t*2.6)%300))+' '+f1(Math.sin(t*.3)*1.2)+')');if(B)B.setAttribute('transform','translate('+f1(-340+((t*1.6)%340))+' 0)');
   // 밧줄: 고물 말뚝 → 뱃전 너머 → 물속(배가 움직이는 동안은 뒤로 끌림)
   const drag=(1-sm(c.enter))*.9+.08*Math.sin(t*.7);
   const p0=toWorld(c,[-44,-12]),p1=toWorld(c,[-50,-9]);
   const ex=p1[0]-8-drag*40,ey=surf(ex,t,a)+.6;
   const cx=(p1[0]+ex)/2-2,cy=Math.max(p1[1],ey)+3-drag*2;
   const d='M'+f1(p0[0])+','+f1(p0[1])+' L'+f1(p1[0])+','+f1(p1[1])+' Q'+f1(cx)+','+f1(cy)+' '+f1(ex)+','+f1(ey);
   el.querySelectorAll('.rp-rope').forEach(p=>p.setAttribute('d',d));
   el.querySelector('.rp-knot').setAttribute('d','M'+f1(p0[0]-1.6)+','+f1(p0[1]-1)+' L'+f1(p0[0]+1.6)+','+f1(p0[1]+1)+' M'+f1(p0[0]-1.6)+','+f1(p0[1]+1)+' L'+f1(p0[0]+1.6)+','+f1(p0[1]-1));
   // 물속 부분: 흙탕에 묻혀 금세 사라짐
   let u='M'+f1(ex)+','+f1(ey);for(let k=1;k<=8;k++){const yy=ey+k*5,xx=ex-drag*k*5+Math.sin(t*.8+k*.7)*1.6*k/8;u+=' L'+f1(xx)+','+f1(yy);}
   el.querySelectorAll('.rp-under').forEach(p=>p.setAttribute('d',u));
   const rg=el.querySelector('.rp-ring');rg.setAttribute('cx',f1(ex));rg.setAttribute('cy',f1(ey+.6));rg.setAttribute('rx',f1(4+Math.sin(t*1.8)*.6+drag*3));rg.setAttribute('ry','1');
  }
 };

 /* ───────── 21-44 · 천둥구름 호수 ─────────
    「회색 구름이 회색 물 위에 낮게 깔려 있다. 구름 속 어딘가에서 마른 소리가 난다.」
    · 하늘 · 물: 잿빛. 무거운 구름이 물 바로 위까지 낮게 깔려 천천히 흐른다(위는 엷고, 아래 밑면은 짙고 들쭉날쭉, 물에 닿을 듯한 조각구름).
    · 마른 소리(천둥)는 그리지 않는다. 번쩍임도 아직 없다(사건에서). */
 THEMES[44]={
  skyTop:'#2a2e30',skyMid:'#3e4244',skyHorizon:'#55595b',moon:'#000000',
  seaTop:'#6a6e70',seaMid:'#3a3e40',seaBottom:'#101214',
  crest:'#c8ccce',swell:'#7a7e80',hatch:'#e4e8ea',boat:'#060708',rim:'#a8acae',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.6,drift:.35
 };
 LAYERS[44]={
  sky(th){
   const n=N();if(!n)return '';
   return '<defs>'+n.pattern('tcA','tc-a',{size:256,cell:64,oct:5,rgb:[176,180,184],lo:.22,hi:.72,stretch:[3.2,1],seed:241},520,120)+
     n.pattern('tcB','tc-b',{size:256,cell:84,oct:5,rgb:[16,18,20],lo:.18,hi:.66,stretch:[3.6,1],seed:251},600,130)+
     n.pattern('tcC','tc-c',{size:256,cell:40,oct:4,rgb:[110,114,118],lo:.5,hi:.9,stretch:[4,1],seed:257},420,90)+
     '<linearGradient id="tcMask1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".25"/><stop offset=".55" stop-color="#fff" stop-opacity=".9"/><stop offset=".9" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
     '<linearGradient id="tcBase" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#202426" stop-opacity="0"/><stop offset=".6" stop-color="#202426" stop-opacity=".85"/><stop offset="1" stop-color="#2a2e30" stop-opacity=".6"/></linearGradient>'+
     '<mask id="tcM" maskContentUnits="userSpaceOnUse"><rect x="-400" y="10" width="1600" height="112" fill="url(#tcMask1)"/></mask></defs>'+
    '<rect x="0" y="40" width="800" height="90" fill="url(#tcBase)"/>'+
    '<g mask="url(#tcM)"><g class="tc-a"><rect x="-600" y="0" width="2000" height="130" fill="url(#tcA)" opacity=".95"/></g><g class="tc-b"><rect x="-600" y="30" width="2000" height="100" fill="url(#tcB)" opacity="1"/></g></g>'+
    '<g class="tc-c"><rect x="-600" y="106" width="2000" height="22" fill="url(#tcC)" opacity=".45" style="filter:blur(1.5px)"/></g>';
  },
  under(th){
   const n=N();let gl='';for(let i=0;i<10;i++)gl+='<path/>';
   return '<defs>'+(n?n.pattern('tcW','tc-w',{size:256,cell:44,oct:4,rgb:[200,204,208],lo:.6,hi:.92,stretch:[3,1],seed:263},320,70):'')+'</defs>'+
    (n?'<g class="tc-w"><rect x="-300" y="126" width="1700" height="80" fill="url(#tcW)" opacity=".16" clip-path="url(#lfxBelow)"/></g>':'')+'<g class="tc-gl">'+gl+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c;
   const mv=(s,sp,w)=>{const e=el.querySelector(s);if(e)e.setAttribute('transform','translate('+f1(-((t*sp)%w))+' 0)');};
   mv('.tc-a',2.2,520);mv('.tc-b',3.4,600);mv('.tc-c',5,420);mv('.tc-w',2.4,320);
   el.querySelectorAll('.tc-gl path').forEach((p,i)=>{const per=5+i%3,ph=((t+i*1.2)/per)%1,cyc=Math.floor((t+i*1.2)/per),x=120+((cyc*157+i*211)%560),y=surf(x,t,a)+5+(i%5)*9,w=9+(i%3)*8;
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' Q'+f1(x)+','+f1(y-1)+' '+f1(x+w)+','+f1(y));p.style.opacity=(Math.sin(Math.PI*ph)*.3).toFixed(3);});
  }
 };

 /* ───────── 21-45 · 갈매빛 호수 ─────────
    「물이 갈매빛이다. 수면이 고요하다. 가끔 무언가 이 물 위를 스치고 지나간다. 지나간 자리는 아무 일도 없었던 듯 도로 고요해진다.」
    · 물: 갈매빛(짙은 청록), 고요한 수면(너울 거의 없음).
    · 스치는 것: 배가 도착한 뒤 가끔, 보이지 않는 무언가가 수면을 빠르게 스치고 지나간다. 지나는 자리에 V자 물살과 물보라 한 줄기만 생기고,
      잠시 뒤 물살은 흔적 없이 가라앉는다(스치는 것 자체는 그리지 않음). */
 THEMES[45]={
  skyTop:'#040807',skyMid:'#0e1c18',skyHorizon:'#2a4038',moon:'#e0f0ea',
  seaTop:'#3a6458',seaMid:'#1c362e',seaBottom:'#06100c',
  crest:'#d8f0e6',swell:'#4a7a6c',hatch:'#e8fff6',boat:'#030605',rim:'#a8c8bc',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.22,drift:.2
 };
 const SKIM={every:7.5,speed:300,len:150};
 LAYERS[45]={
  under(th){let w='';for(let i=0;i<4;i++)w+='<path class="sk-w" data-i="'+i+'"/>';let s='';for(let i=0;i<10;i++)s+='<ellipse rx=".9" ry=".5"/>';
   return '<g class="sk-wake">'+w+'</g><g class="sk-spray">'+s+'</g><path class="sk-calm"/>';},
  paint(el,c){
   const {t,a,surf}=c,ta=arrived(c);
   const ws=el.querySelectorAll('.sk-w'),sp=el.querySelectorAll('.sk-spray ellipse'),calm=el.querySelector('.sk-calm');
   if(ta<.8){ws.forEach(p=>p.style.opacity='0');sp.forEach(p=>p.style.opacity='0');calm.style.opacity='0';return;}
   const k=Math.floor((ta-.8)/SKIM.every),dt=(ta-.8)-k*SKIM.every,dir=R(k*3.7)<.5?-1:1,dep=6+R(k*5.1)*30;
   const x0=dir<0?660:140,hx=x0+dir*dt*SKIM.speed,y=surf(hx,t,a)+dep;
   const vis=hx>100&&hx<700;
   // V자 물살: 지나간 쪽으로 벌어지며 빠르게 잦아듦
   ws.forEach((p,i)=>{const side=i%2?1:-1,lag=i<2?0:.35;let d='';
    for(let j=0;j<=12;j++){const u=j/12,back=u*SKIM.len*(1-lag*.4),xx=hx-dir*back,age=back/SKIM.speed+lag,spread=(4+u*16)*(.4+.6*(1-lag)),yy=surf(xx,t,a)+dep+side*spread*.32*(dep/30+.4);
     d+=(j?' L':'M')+f1(xx)+','+f1(yy+Math.sin(u*14-t*9)*.4*u);}
    p.setAttribute('d',d);p.style.opacity=(vis?(i<2?.7:.35)*Math.max(0,1-dt*.0):0).toFixed(2);p.style.strokeWidth=(i<2?1:.7).toFixed(1);});
   // 머리 쪽 물보라 한 줄기(무언가는 보이지 않음)
   sp.forEach((e,i)=>{if(!vis){e.style.opacity='0';return;}const ph=((t*3+i*.13)%1),xx=hx-dir*(ph*26+R(i)*6),yy=y-2-Math.sin(ph*Math.PI)*(3+R(i+4)*4);
    e.setAttribute('cx',f1(xx));e.setAttribute('cy',f1(yy));e.style.opacity=((1-ph)*.75).toFixed(2);});
   // 지나간 뒤: 잔물결 한 줄이 남았다가 1.5초쯤에 도로 고요해짐
   const pass=(dir<0?(x0-200):(600-x0))/SKIM.speed+.2,after=dt-pass;
   if(after>0&&after<1.8){let d='';for(let x=200;x<=600;x+=8){d+=(d?' L':'M')+x+','+f1(surf(x,t,a)+dep+Math.sin(x*.12+t*3)*.8*(1-after/1.8));}calm.setAttribute('d',d);calm.style.opacity=(.4*(1-after/1.8)).toFixed(2);}else calm.style.opacity='0';
  }
 };

 const css=
  '.lakefx[data-lake="41"]{background:#06080a;border-color:#6a767e}.lakefx[data-lake="41"] .lfx-top{color:#eef4f8}'+
  '.lakefx[data-lake="41"] .lfx-reflection{opacity:.85!important;filter:none}.lakefx .rf-ring,.lakefx .rf-slipring{fill:none;stroke:#f0f6fa;stroke-width:.6}'+
  '.lakefx[data-lake="42"]{background:#0a0408;border-color:#8a2a44}.lakefx[data-lake="42"] .lfx-top{color:#ffe0e8}'+
  '.lakefx .bu-gl path{fill:none;stroke:#f8d0dc;stroke-width:.9;stroke-linecap:round}.lakefx .by-wl{fill:none;stroke:#f8d0dc;stroke-width:.5;stroke-opacity:.5}'+
  '.lakefx[data-lake="43"]{background:#0c0906;border-color:#8a6a3a}.lakefx[data-lake="43"] .lfx-top{color:#f8e8cc}'+
  '.lakefx .rp-rope{fill:none;stroke:#2a1c0c;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.lakefx .rp-rope.hi{stroke:#c8a46a;stroke-width:.7;stroke-dasharray:1.4 1.2;stroke-opacity:.8}'+
  '.lakefx .rp-under{fill:none;stroke:#3a2a12;stroke-width:1.8;stroke-linecap:round;opacity:.55}.lakefx .rp-under.hi{stroke:#a88a5a;stroke-width:.6;stroke-dasharray:1.4 1.2;opacity:.35}'+
  '.lakefx .rp-knot{fill:none;stroke:#c8a46a;stroke-width:.9;stroke-linecap:round}.lakefx .rp-ring{fill:none;stroke:#f0dcb4;stroke-width:.5;stroke-opacity:.6}'+
  '.lakefx[data-lake="44"]{background:#141618;border-color:#5a5e60}.lakefx[data-lake="44"] .lfx-top{color:#e4e8ea}.lakefx[data-lake="44"] .lfx-horizon{stroke-opacity:.05}'+
  '.lakefx .tc-gl path{fill:none;stroke:#d8dcde;stroke-width:.8;stroke-linecap:round}'+
  '.lakefx[data-lake="45"]{background:#040807;border-color:#3a6a5a}.lakefx[data-lake="45"] .lfx-top{color:#e0f4ec}'+
  '.lakefx .sk-w{fill:none;stroke:#d8f0e6;stroke-linecap:round}.lakefx .sk-spray ellipse{fill:#e8fff6}.lakefx .sk-calm{fill:none;stroke:#d8f0e6;stroke-width:.6}';
 const st=document.createElement('style');st.id='lake-themes-v025j';st.textContent=css;document.head.appendChild(st);
})();

/* Great Lake v0.2.5 · 호수별 진입 장면 테마 (21-46 ~ 21-50)
   진입 묘사에서 구체적인 것만 그린다(소리처럼 보이지 않는 것은 그리지 않음).
   배가 도착한 뒤에야 있어야 할 것은 도착한 뒤에 나타낸다.
   화면에 보이는 가로 범위: PC 약 x 205~595, 휴대폰 약 x 267~533 (viewBox 800). 배는 x≈360 부근(뱃전 약 310~410)에 멈춘다. */
(function(){
 'use strict';
 const FX=window.GREAT_LAKE_FX;if(!FX||!FX.themes||!FX.layers)return;
 const THEMES=FX.themes,LAYERS=FX.layers,N=()=>window.FxNoise;
 const f1=n=>n.toFixed(1),f2=n=>n.toFixed(2),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=k=>{k=cl(k,0,1);return k*k*(3-2*k);};
 const R=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 const toWorld=(c,p)=>{const r=c.roll*Math.PI/180;return [c.x+c.s*(p[0]*Math.cos(r)-p[1]*Math.sin(r)),c.y+c.s*(p[0]*Math.sin(r)+p[1]*Math.cos(r))];};
 const arrived=c=>{const A=FX.ENTER_SECONDS||8;return c.t<A?-1:c.t-A;};
 const story=()=>{try{return (typeof state!=='undefined'&&state.lakeStory)||null;}catch(e){return null;}};

 /* ───────── 21-46 · 양식하는 호수 ─────────
    「흰색과 검은색이 섞인 기묘한 물색 사이로 사각형의 양식장이 보인다. 저 멀리 후드를 눌러쓴 그림자가 무언가를 긷고 있다.」
    · 물: 흰 결과 검은 결이 섞이지 않고 마블처럼 뒤엉켜 천천히 흐른다.
    · 양식장: 물 위에 떠 있는 네모난 틀(널판 통로 · 모서리 말뚝 · 부낭 · 물속 그물). 먼 줄과 앞줄에 여럿.
    · 그림자: 먼 양식장 통로 위, 후드를 눌러쓴 검은 형체가 자루 긴 국자로 틀 안을 떠서 들어 올리고 통에 붓기를 되풀이한다. */
 THEMES[46]={
  skyTop:'#050606',skyMid:'#161a18',skyHorizon:'#3e4642',moon:'#e6ece8',
  seaTop:'#8e9894',seaMid:'#4e5652',seaBottom:'#121514',
  crest:'#f6f8f6',swell:'#b4bcb8',hatch:'#ffffff',boat:'#050605',rim:'#d0d8d4',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.45,drift:.35
 };
 // 양식장: [가운데 x, 수면 아래 깊이(앞줄일수록 큼), 앞쪽 너비, 안쪽 깊이(세로), 그림자가 선 곳?]
 const PENS=[[262,2.5,58,4.2,0],[506,3,74,5,1],[612,2,46,3.4,0],[226,26,92,13,0],[528,30,104,15,0],[168,10,60,7,0]];
 function penMarkup(i){
  return '<g class="fm-pen" data-i="'+i+'"><path class="fm-in"/><path class="fm-net"/><path class="fm-beam far"/><path class="fm-beam side"/><path class="fm-beam near"/>'+
   '<path class="fm-plank"/><path class="fm-float"/><path class="fm-post"/><path class="fm-postref"/>'+(PENS[i][4]?'<g class="fm-who"></g>':'')+'</g>';
 }
 // 후드를 눌러쓴 그림자(국자를 쥔 팔은 따로 움직임). 발이 원점, 위가 -y. 키 약 20.
 const WHO='<path class="fm-body" d="M-3.2,0 L-3.6,-4 Q-4.4,-9 -3.4,-12.4 Q-3.6,-17.6 -0.4,-19.4 Q3,-20 4.2,-16.8 Q4.8,-14.4 3.6,-12.6 Q4.4,-8 3.8,-4 L3.4,0 Z"/>'+
  '<path class="fm-hood" d="M-2.4,-13.4 Q-2.8,-18.4 0,-19.4 Q3.4,-19.8 4,-16.4 Q4.4,-14.6 3.4,-13 Q2.6,-15.6 1.4,-15.4 Q.6,-13.6 -2.4,-13.4 Z"/>'+
  '<path class="fm-fold" d="M-1.4,-11 Q-1.8,-6 -1.2,-1 M1.2,-10.6 Q1.6,-5 1.2,-.8"/>'+
  '<g class="fm-arm"><path class="fm-sleeve" d="M0,0 Q3,1.4 6,1.2 L6.2,2.6 Q2.6,3 -.6,1.6 Z"/><g class="fm-ladle"><path class="fm-pole" d="M5,1.8 L26,1.8"/><path class="fm-cup" d="M25,0 Q25,4.4 28.4,4.4 Q31.6,4.4 31.6,0 Z"/><path class="fm-load" d="M25.6,.6 Q28.4,-1.6 31,.6 Z"/></g></g>'+
  '<path class="fm-pail" d="M-9.4,-3.4 L-5.2,-3.4 L-5.8,0 L-8.8,0 Z"/><path class="fm-pailrim" d="M-9.6,-3.4 L-5,-3.4"/>';
 LAYERS[46]={
  under(th){
   const n=N();let veins='',pens='',drips='';for(let i=0;i<10;i++)veins+='<path/>';
   PENS.forEach((p,i)=>{if(p[1]<12)pens+=penMarkup(i);});for(let i=0;i<5;i++)drips+='<circle r=".55"/>';
   return '<defs>'+(n?n.pattern('fmW','fm-w',{size:256,cell:44,oct:4,rgb:[252,252,250],lo:.56,hi:.86,stretch:[4,1],seed:461},360,72):'')+
     (n?n.pattern('fmB','fm-b',{size:256,cell:52,oct:4,rgb:[6,8,7],lo:.5,hi:.84,stretch:[3.4,1],seed:467},380,76):'')+'</defs>'+
    '<g clip-path="url(#lfxBelow)">'+(n?'<g class="fm-a"><rect x="-400" y="120" width="1800" height="84" fill="url(#fmW)" opacity=".62"/></g><g class="fm-c"><rect x="-400" y="120" width="1800" height="84" fill="url(#fmB)" opacity=".82"/></g>':'')+
    '<g class="fm-veins" fill="none" stroke-linecap="round">'+veins+'</g></g>'+
    '<g class="fm-pens">'+pens+'</g><g class="fm-drips">'+drips+'</g><ellipse class="fm-dipring"/>';
  },
  surface(th){let pens='';PENS.forEach((p,i)=>{if(p[1]>=12)pens+=penMarkup(i);});return '<g class="fm-pens">'+pens+'</g>';},
  paint(el,c){
   const {t,a,surf}=c;
   const A=el.querySelector('.fm-a'),B=el.querySelector('.fm-c');
   if(A)A.setAttribute('transform','translate('+f1(-((t*3.2)%360))+' '+f1(Math.sin(t*.21)*1.4)+')');
   if(B)B.setAttribute('transform','translate('+f1(-380+((t*2.4)%380))+' '+f1(Math.sin(t*.17+1)*1.2)+')');
   // 흰 결 · 검은 결: 서로 반대로 흘러가며 꼬이는 마블 줄기
   el.querySelectorAll('.fm-veins path').forEach((p,i)=>{
    const w=i%2,y0=surf(400,t,a)+3+i*6.4+(i*i)*.12,amp=1.2+(i%4)*.9,dir=w?1:-1;let d='';
    for(let x=-20;x<=820;x+=10){const y=y0+Math.sin(x*(.018+i*.0021)+dir*t*.32+i*1.7)*amp+Math.sin(x*.061-dir*t*.5+i)*amp*.45;d+=(d?' L':'M')+x+','+f1(y);}
    p.setAttribute('d',d);p.setAttribute('stroke',w?'#fbfcfb':'#050606');p.setAttribute('stroke-width',f2((.9+(i%3)*.9)*(1+i*.08)));
    p.style.opacity=((w?.5:.7)*(.7+.3*Math.sin(t*.4+i*2.1))).toFixed(3);
   });
   el.querySelectorAll('.fm-pen').forEach(g=>{
    const i=+g.dataset.i,[cx,dep,w,dh,who]=PENS[i],sc=w/80;
    const yN=surf(cx,t,a)+dep+Math.sin(t*1.1+i)*.35*a,yF=yN-dh,wf=w*(.86-dep*.004),sk=(cx-400)*.035*dh/10;   // 먼 변은 조금 좁고 소실점 쪽으로 밀림
    const nl=cx-w/2,nr=cx+w/2,fl=cx-wf/2-sk,fr=cx+wf/2-sk,tilt=(surf(cx+20,t,a)-surf(cx-20,t,a))/40*w*.5;
    const P=(x,y)=>f1(x)+','+f1(y);
    const yNl=yN-tilt,yNr=yN+tilt,yFl=yF-tilt*.8,yFr=yF+tilt*.8,bt=1.1+sc*1.6;   // 널판 두께
    g.querySelector('.fm-in').setAttribute('d','M'+P(fl,yFl)+' L'+P(fr,yFr)+' L'+P(nr,yNr)+' L'+P(nl,yNl)+' Z');
    // 물속 그물: 틀 안에 비치는 성긴 격자
    let net='';for(let k=1;k<6;k++){const u=k/6;net+='M'+P(fl+(nl-fl)*0+(fr-fl)*u+((nr-nl)-(fr-fl))*u*0,yFl+(yFr-yFl)*u)+' L'+P(nl+(nr-nl)*u,yNl+(yNr-yNl)*u+2*sc);}
    for(let k=1;k<4;k++){const u=k/4;net+='M'+P(fl+(nl-fl)*u,yFl+(yNl-yFl)*u+1)+' L'+P(fr+(nr-fr)*u,yFr+(yNr-yFr)*u+1);}
    g.querySelector('.fm-net').setAttribute('d',net);
    g.querySelector('.fm-beam.far').setAttribute('d','M'+P(fl,yFl)+' L'+P(fr,yFr)+' L'+P(fr,yFr-bt*.7)+' L'+P(fl,yFl-bt*.7)+' Z');
    g.querySelector('.fm-beam.side').setAttribute('d','M'+P(fl,yFl)+' L'+P(nl,yNl)+' L'+P(nl,yNl-bt)+' L'+P(fl,yFl-bt*.7)+' Z M'+P(fr,yFr)+' L'+P(nr,yNr)+' L'+P(nr,yNr-bt)+' L'+P(fr,yFr-bt*.7)+' Z');
    g.querySelector('.fm-beam.near').setAttribute('d','M'+P(nl,yNl)+' L'+P(nr,yNr)+' L'+P(nr,yNr-bt)+' L'+P(nl,yNl-bt)+' Z');
    // 널판 이음매 · 부낭 · 말뚝
    let pl='';const np=Math.round(w/5);for(let k=1;k<np;k++){const u=k/np;pl+='M'+P(nl+(nr-nl)*u,yNl+(yNr-yNl)*u-bt)+' L'+P(nl+(nr-nl)*u,yNl+(yNr-yNl)*u);const uf=k/np;if(k%2)pl+='M'+P(fl+(fr-fl)*uf,yFl+(yFr-yFl)*uf-bt*.7)+' L'+P(fl+(fr-fl)*uf,yFl+(yFr-yFl)*uf);}
    g.querySelector('.fm-plank').setAttribute('d',pl);
    let fl8='';const nf=Math.max(3,Math.round(w/16));for(let k=0;k<=nf;k++){const u=k/nf,x=nl+(nr-nl)*u,y=yNl+(yNr-yNl)*u+.5,r=1.4+sc*1.6;fl8+='M'+f1(x-r)+','+f1(y)+' A'+f1(r)+','+f1(r*.45)+' 0 0 0 '+f1(x+r)+','+f1(y)+' Z';}
    g.querySelector('.fm-float').setAttribute('d',fl8);
    let po='',pr='';const ph=5+sc*9;[[nl,yNl,1],[nr,yNr,1],[fl,yFl,.72],[fr,yFr,.72]].forEach(([x,y,k],j)=>{const lean=Math.sin(t*.6+i+j)*.4;po+='M'+P(x,y)+' L'+P(x+lean,y-ph*k);pr+='M'+P(x,y+1)+' L'+P(x-lean,y+1+ph*k*.6);});
    g.querySelector('.fm-post').setAttribute('d',po);g.querySelector('.fm-post').setAttribute('stroke-width',f2(.6+sc*.9));
    g.querySelector('.fm-postref').setAttribute('d',pr);g.querySelector('.fm-postref').setAttribute('stroke-width',f2(.5+sc*.7));
    // 그림자: 먼 양식장 오른쪽 통로 위에서 긷는다(약 5.6초 주기: 굽혀 떠냄 → 들어 올림 → 통에 부음 → 섬)
    const wg=g.querySelector('.fm-who');if(wg){
     if(!wg.firstChild)wg.innerHTML='<g class="fm-whob">'+WHO+'</g>';
     const u=fr-(fr-fl)*.18,v=yFr+(yNr-yFr)*.08-bt*.7,SC=.82;
     const cy=((t+1.2)%5.6)/5.6;
     // 국자 각도(어깨 기준, 도): 위(-) · 아래(+)
     let ang,bend,load;
     if(cy<.26){const k=sm(cy/.26);ang=-30+k*92;bend=k*14;load=0;}                    // 굽히며 국자를 틀 안 물로
     else if(cy<.38){ang=62+Math.sin((cy-.26)/.12*Math.PI*2)*3;bend=14;load=0;}          // 떠냄
     else if(cy<.62){const k=sm((cy-.38)/.24);ang=62-k*112;bend=14-k*14;load=1;}         // 들어 올림
     else if(cy<.8){const k=sm((cy-.62)/.18);ang=-50+k*-26;bend=0;load=1-k;}              // 등 뒤 통 쪽으로 돌려 부음
     else{const k=sm((cy-.8)/.2);ang=-76+k*46;bend=0;load=0;}
     const flip=-1;   // 틀 안쪽(왼쪽)을 향함
     wg.querySelector('.fm-whob').setAttribute('transform','translate('+f1(u)+' '+f1(v)+') scale('+(flip*SC)+' '+SC+') rotate('+f1(bend)+' 0 0)');
     const arm=wg.querySelector('.fm-arm');arm.setAttribute('transform','translate(1.4 -12.2) rotate('+f1(ang)+')');
     wg.querySelector('.fm-load').style.opacity=load.toFixed(2);
     // 떠낸 자리의 둥근 물결 · 들어 올릴 때 떨어지는 물방울(월드 좌표)
     const rr=Math.PI/180*ang,cupL=[1.4+29*Math.cos(rr)-2*Math.sin(rr),-12.2+29*Math.sin(rr)+2*Math.cos(rr)];
     const bR=Math.PI/180*bend,cx2=cupL[0]*Math.cos(bR)-cupL[1]*Math.sin(bR),cy2=cupL[0]*Math.sin(bR)+cupL[1]*Math.cos(bR);
     const wx=u+flip*SC*cx2,wy=v+SC*cy2;
     const ring=el.querySelector('.fm-dipring'),rk=(cy-.28)/.3;
     if(rk>0&&rk<1){ring.setAttribute('cx',f1(u-12));ring.setAttribute('cy',f1(v+1.6));ring.setAttribute('rx',f1(1.5+rk*6));ring.setAttribute('ry',f1(.4+rk*1.2));ring.style.opacity=((1-rk)*.7).toFixed(2);}else ring.style.opacity='0';
     el.querySelectorAll('.fm-drips circle').forEach((d,k)=>{const dk=((cy-.4)*4.2+k*.21)%1;
      if(cy>.4&&cy<.64){d.setAttribute('cx',f1(wx+(k-2)*.4));d.setAttribute('cy',f1(wy+dk*6));d.style.opacity=((1-dk)*.8).toFixed(2);}else d.style.opacity='0';});
    }
   });
  }
 };

 /* ───────── 21-47 · 어둠 호수 ─────────
    「물이 어둠으로 뒤덮여 있다. 물 위에 등불이 점점이 떠 있다. 배가 일정한 빠르기로 나아가자 불빛이 하나씩 꺼지고 있다.」
    · 물: 어둠에 덮여 물빛이 거의 없다. 떠 있는 등불 빛이 닿는 자리만 수면이 드러난다.
    · 등불: 작은 나무 받침 위 종이 등. 안에 불꽃, 둘레에 빛무리, 물에 길게 비친 빛.
    · 배가 지나온 뒤쪽(왼쪽)부터 짙은 어둠이 배를 따라오고, 어둠이 닿은 등불부터 하나씩 꺼진다. 우리 배의 등불은 그대로. */
 THEMES[47]={
  skyTop:'#010103',skyMid:'#03050a',skyHorizon:'#080b14',moon:'#000000',
  seaTop:'#0e1320',seaMid:'#070a12',seaBottom:'#010203',
  crest:'#3a4258',swell:'#151b2a',hatch:'#5a6278',boat:'#020306',rim:'#5a5040',
  lamp:'#ffb048',lampCore:'#fff0c8',bob:.4,drift:.3
 };
 // 등불: [x, 수면 아래 깊이, 크기]  (앞줄일수록 깊고 큼)
 const LAN=[[60,2,.42],[118,9,.6],[176,3,.45],[214,16,.74],[248,4,.48],[286,24,.86],[300,6,.5],[248,34,.95],
            [440,3,.46],[470,15,.7],[508,5,.5],[548,26,.9],[580,8,.56],[624,3,.44],[660,18,.76],[700,6,.5],[452,38,1]];
 const lanG=front=>{let s='';LAN.forEach((l,i)=>{if((l[1]>=12)!==front)return;
  s+='<g class="dk-lan" data-i="'+i+'"><ellipse class="dk-halo" rx="44" ry="24" fill="url(#dkHalo)"/><g class="dk-ref"><ellipse rx="3.4" ry="15" fill="url(#dkRef)"/></g>'+
   '<g class="dk-body"><path class="dk-float" d="M-6.2,0 L6.2,0 L5,2.2 L-5,2.2 Z"/><path class="dk-floatt" d="M-6.2,0 L6.2,0"/>'+
   '<path class="dk-paper" d="M-3.8,-1 Q-4.6,-6 -3.4,-10.6 L3.4,-10.6 Q4.6,-6 3.8,-1 Z"/><path class="dk-rib" d="M-4.2,-4 L4.2,-4 M-4.3,-7.2 L4.3,-7.2"/>'+
   '<path class="dk-cap" d="M-4.2,-10.6 L4.2,-10.6 L3.2,-12.2 L-3.2,-12.2 Z"/><path class="dk-cap" d="M-4,-1 L4,-1 L4.4,0 L-4.4,0 Z"/>'+
   '<path class="dk-flame" d="M0,-2.6 Q-1.5,-4.6 0,-7.8 Q1.5,-4.6 0,-2.6 Z"/></g></g>';});return s;};
 const DK_EDGE=c=>{const ta=arrived(c);return c.x-74+(ta<0?0:sm(ta/9)*20);};   // 어둠의 앞머리: 배를 따라오다 도착 뒤 조금 더 다가옴
 LAYERS[47]={
  under(th){
   const n=N();
   return '<defs><radialGradient id="dkHalo"><stop stop-color="#ffc060" stop-opacity=".75"/><stop offset=".25" stop-color="#ff9a30" stop-opacity=".26"/><stop offset=".7" stop-color="#a05010" stop-opacity=".03"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'+
     '<radialGradient id="dkRef"><stop stop-color="#ffc060" stop-opacity=".6"/><stop offset=".5" stop-color="#ff9a30" stop-opacity=".18"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>'+
     '<linearGradient id="dkDark" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#000" stop-opacity=".97"/><stop offset=".78" stop-color="#000" stop-opacity=".9"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>'+
     (n?n.pattern('dkSm','dk-sm',{size:256,cell:46,oct:4,rgb:[0,0,0],lo:.35,hi:.85,stretch:[1.6,1],seed:471},200,80):'')+'</defs>'+
    '<g class="dk-lans">'+lanG(false)+'</g>';
  },
  surface(th){
   const n=N();
   return '<g class="dk-lans">'+lanG(true)+'</g>'+
    // 뒤에서 배를 따라오는 짙은 어둠(수면 위로 낮게 깔린 덩어리, 앞머리는 들쭉날쭉)
    '<defs><linearGradient id="dkFX" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff"/><stop offset=".35" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
     '<linearGradient id="dkFY" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>'+
     '<mask id="dkMk" maskUnits="userSpaceOnUse" x="-60" y="70" width="920" height="140"><rect class="dk-mk0" x="-60" y="70" height="140" fill="#fff"/><rect class="dk-mk1" y="70" width="150" height="140" fill="url(#dkFX)"/><rect x="-60" y="70" width="920" height="44" fill="url(#dkFY)"/></mask></defs>'+
    '<g class="dk-dark" mask="url(#dkMk)"><rect x="-60" y="70" width="920" height="140" fill="#000" opacity=".95"/>'+(n?'<rect class="dk-edge" y="70" width="160" height="140" fill="url(#dkSm)"/>':'')+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c,ex=DK_EDGE(c);
   const m0=el.querySelector('.dk-mk0'),m1=el.querySelector('.dk-mk1'),fx0=ex-118+Math.sin(t*.6)*3;
   m0.setAttribute('width',f1(Math.max(0,fx0+60)));m1.setAttribute('x',f1(fx0));
   const e1=el.querySelector('.dk-edge');if(e1){e1.setAttribute('x',f1(ex-150));e1.setAttribute('transform','translate('+f1(-((t*4)%200))+' '+f1(Math.sin(t*.5)*2)+')');e1.setAttribute('width',f1(360));}
   el.querySelectorAll('.dk-lan').forEach(g=>{
    const i=+g.dataset.i,[x0,dep,sc]=LAN[i],x=x0+Math.sin(t*.3+i)*1.2,y=surf(x,t,a)+dep+Math.sin(t*1.4+i*1.7)*.5*a;
    const tilt=Math.atan((surf(x+6,t,a)-surf(x-6,t,a))/12)*57+Math.sin(t*1.1+i)*3;
    // 어둠이 닿은 정도(앞머리를 지나면 1). 꺼질 때 잠깐 흔들리다 꺼짐
    const k=sm((ex-x+2)/14),out=k>=1?1:k,fl=out<=0?1:out>=1?0:(1-out)*(.6+.4*Math.sin(t*40+i*7));
    const flick=.88+.12*Math.sin(t*9+i*3)+.05*Math.sin(t*23+i);
    const on=fl*flick;
    g.setAttribute('transform','translate('+f1(x)+' '+f1(y)+')');
    g.querySelector('.dk-body').setAttribute('transform','scale('+sc+') rotate('+f2(tilt)+')');
    g.querySelector('.dk-halo').setAttribute('transform','translate(0 '+f1(-6*sc)+') scale('+f2(sc)+')');g.querySelector('.dk-halo').style.opacity=on.toFixed(3);
    g.querySelector('.dk-ref').setAttribute('transform','translate(0 '+f1(14*sc+1)+') scale('+f2(sc*(1+.08*Math.sin(t*2+i)))+')');g.querySelector('.dk-ref').style.opacity=(on*.9).toFixed(3);
    g.querySelector('.dk-flame').style.opacity=on.toFixed(3);
    g.querySelector('.dk-paper').style.fill=out>=1?'#1a1610':'';g.querySelector('.dk-paper').style.opacity=(.25+.75*Math.max(on,.08)).toFixed(3);
    g.style.opacity=(1-.7*sm((ex-x-30)/40)).toFixed(3);   // 꺼진 등은 어둠 속으로 묻힘
   });
  }
 };

 /* ───────── 21-48 · 무지개빛 호수 ─────────
    「물이 무지개빛으로 반짝인다. 수면이 흐트러짐 없이 고르다. 앞쪽에서 물길이 갈라지고 있다.」
    · 물: 기름막처럼 얇은 무지개빛 결이 고른 수면 위로 천천히 흐르고, 작은 무지개빛 반짝임이 여기저기서 돋았다 사라진다.
    · 고른 수면: 너울·잔물결 없이 판판하다.
    · 물길: 배가 도착한 뒤, 뱃머리 앞쪽 물길이 두 갈래(먼 쪽 · 가까운 쪽)로 갈라지기 시작해 점점 벌어진다. */
 THEMES[48]={
  skyTop:'#06050a',skyMid:'#18142a',skyHorizon:'#4a4064',moon:'#f0e8ff',
  seaTop:'#a898c0',seaMid:'#5a4c78',seaBottom:'#16121f',
  crest:'#fbf6ff',swell:'#c8b8e0',hatch:'#ffffff',boat:'#060509',rim:'#e0d4f0',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.04,drift:.12
 };
 const RAIN=['#ff9ab8','#ffc890','#fff0a0','#a8f0b8','#90d8ff','#b8a8ff','#ff9ab8'];
 const rainStops=o=>RAIN.map((c,i)=>'<stop offset="'+f2(i/(RAIN.length-1))+'" stop-color="'+c+'" stop-opacity="'+o+'"/>').join('');
 LAYERS[48]={
  under(th){
   let sp='';for(let i=0;i<16;i++)sp+='<path/>';
   return '<defs><linearGradient id="rbH" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="260" y2="18" spreadMethod="repeat">'+rainStops(1)+'</linearGradient>'+
     '<linearGradient id="rbV" gradientUnits="userSpaceOnUse" x1="0" y1="128" x2="0" y2="150" spreadMethod="reflect">'+rainStops(1)+'</linearGradient>'+
     '<linearGradient id="rbLane" gradientUnits="userSpaceOnUse" x1="420" y1="0" x2="640" y2="0" spreadMethod="reflect">'+rainStops(1)+'</linearGradient>'+
     '<linearGradient id="rbFade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient>'+
     '<mask id="rbM" maskUnits="userSpaceOnUse" x="-20" y="100" width="840" height="110"><rect x="-20" y="100" width="840" height="110" fill="url(#rbFade)"/></mask></defs>'+
    '<g clip-path="url(#lfxBelow)" mask="url(#rbM)"><rect class="rb-h" x="-300" y="110" width="1400" height="100" fill="url(#rbH)" opacity=".32"/>'+
    '<rect class="rb-v" x="-20" y="110" width="840" height="100" fill="url(#rbV)" opacity=".17"/>'+
    '<g class="rb-lane"><path class="rb-wedge"/><path class="rb-way a" fill="url(#rbLane)"/><path class="rb-way b" fill="url(#rbLane)"/><path class="rb-edge"/></g></g>'+
    '<g class="rb-sp">'+sp+'</g>';
  },
  paint(el,c){
   const {t,a,surf}=c,ta=arrived(c);
   el.querySelector('.rb-h').setAttribute('transform','translate('+f1(-((t*6)%260))+' 0)');
   el.querySelector('#rbV')&&el.querySelector('#rbV').setAttribute('gradientTransform','translate(0 '+f2(Math.sin(t*.25)*4)+')');
   // 무지개빛 반짝임: 네 갈래 작은 빛
   el.querySelectorAll('.rb-sp path').forEach((p,i)=>{
    const per=1.6+(i%5)*.35,ph=((t+i*.61)/per)%1,cyc=Math.floor((t+i*.61)/per),x=200+((cyc*157+i*263)%400),y=surf(x,t,a)+2+((cyc*31+i*17)%40)*.9;
    const r=(1.2+(i%3)*.7)*Math.sin(Math.PI*ph)*(1+y/400);
    p.setAttribute('d','M'+f1(x-r*2.4)+','+f1(y)+' L'+f1(x)+','+f1(y-r*.35)+' L'+f1(x+r*2.4)+','+f1(y)+' L'+f1(x)+','+f1(y+r*.35)+' Z M'+f1(x)+','+f1(y-r*1.2)+' L'+f1(x+r*.25)+','+f1(y)+' L'+f1(x)+','+f1(y+r*1.2)+' L'+f1(x-r*.25)+','+f1(y)+' Z');
    p.setAttribute('fill',RAIN[(cyc+i)%6]);p.style.opacity=(Math.sin(Math.PI*ph)*.95).toFixed(3);
   });
   // 갈라지는 물길: 도착 뒤 뱃머리 앞에서 한 줄기가 먼 쪽 · 가까운 쪽 두 갈래로 벌어진다
   const lane=el.querySelector('.rb-lane'),k=ta<0?0:sm((ta-.4)/4.2);
   if(k<=0){lane.style.opacity='0';return;}
   lane.style.opacity=f2(Math.min(1,k*3));
   const bow=toWorld(c,[52,4]),x0=bow[0]+4,y0=surf(x0,t,a)+5,fx=x0+70-k*20,fy=surf(fx,t,a)+9;   // 갈림목
   const sp=k;   // 벌어진 정도
   const upEnd=[640,surf(640,t,a)+3.2-sp*0],dnEnd=[650,surf(650,t,a)+22+sp*44];
   const half=(x)=>2.4+(x-x0)*.03;
   const Y=(x)=>surf(x,t,a);
   // 한 줄기(배 앞 ~ 갈림목) + 위 갈래 + 아래 갈래: 각각 가운데 선 둘레로 폭을 준 띠
   const band=(pts,w0,w1)=>{let up='',dn='';pts.forEach((p,j)=>{const u=j/(pts.length-1),w=w0+(w1-w0)*u;up+=(j?' L':'M')+f1(p[0])+','+f1(p[1]-w*.32);dn=' L'+f1(p[0])+','+f1(p[1]+w*.32)+dn;});return up+dn+' Z';};
   const path=(ax,ay,bx,by,cx2,cy2,n)=>{const r=[];for(let j=0;j<=n;j++){const u=j/n,x=(1-u)*(1-u)*ax+2*u*(1-u)*cx2+u*u*bx,y=(1-u)*(1-u)*ay+2*u*(1-u)*cy2+u*u*by;r.push([x,y]);}return r;};
   const trunk=path(x0,y0,fx,fy,(x0+fx)/2,(y0+fy)/2+.5,6);
   const up=path(fx,fy,upEnd[0],upEnd[1],fx+40,fy-2-sp*3,12),dn=path(fx,fy,dnEnd[0],dnEnd[1],fx+46,fy+6+sp*10,12);
   const wa=el.querySelector('.rb-way.a'),wb=el.querySelector('.rb-way.b');
   wa.setAttribute('d',band(trunk.concat(up.slice(1)),6,4));wb.setAttribute('d',band(trunk.concat(dn.slice(1)),6,16));
   wa.style.opacity=wb.style.opacity=(.55).toFixed(2);
   // 두 갈래 사이 쐐기: 무지개빛이 없는 평평한 물
   let w='M'+f1(fx+4)+','+f1(fy);up.slice(1).forEach(p=>w+=' L'+f1(p[0])+','+f1(p[1]+1.6));for(let j=dn.length-1;j>0;j--)w+=' L'+f1(dn[j][0])+','+f1(dn[j][1]-2);
   el.querySelector('.rb-wedge').setAttribute('d',w+' Z');el.querySelector('.rb-wedge').style.opacity=f2(.7*sp);
   let ed='';[up,dn].forEach((P,q)=>{P.forEach((p,j)=>{if(j>1)ed+=(j===2?'M':' L')+f1(p[0])+','+f1(p[1]+(q?-2.4-j*.25:1.4));});});
   el.querySelector('.rb-edge').setAttribute('d',ed);el.querySelector('.rb-edge').style.opacity=f2(.75*sp);
  }
 };

 /* ───────── 21-49 · 종이배 호수 ─────────
    「물이 청회빛이다. 우리 배 곁에 종이배 셋이 나란히 떠 있다. {아는 모양 셋} 종이배다. 누가 띄웠는지는 보이지 않는다.」
    · 물: 청회빛.
    · 종이배 셋: 이번 항해에서 정해진 세 모양(돛이 접힌 · 납작한 · 양끝이 뾰족한 · 뒤집힌 · 끝이 말려 올라간 중 셋)을 그대로 그린다.
      배가 멈춘 자리 바로 앞에 나란히 떠서 물결을 탄다. 접힌 자국 · 그늘진 면 · 물에 젖은 아랫단 · 물에 비친 모습. */
 THEMES[49]={
  skyTop:'#05080a',skyMid:'#151d24',skyHorizon:'#46566a',moon:'#e8f0f6',
  seaTop:'#8a9cac',seaMid:'#4a5a6a',seaBottom:'#121820',
  crest:'#eef4f8',swell:'#a8b8c6',hatch:'#ffffff',boat:'#05070a',rim:'#c8d4de',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.6,drift:.25
 };
 // 종이배 모양(물에 닿는 선이 y=0, 위가 -y, 너비 약 26). 면: 앞 판(밝음) · 옆 날개(그늘) · 돛
 const PAPER={
  '돛이 접힌':'<path class="pp-wing" d="M-13,-6 L-8,0 L8,0 L13,-6 L6,-3.2 L-6,-3.2 Z"/><path class="pp-face" d="M-13,-6 L-6,-3.2 L6,-3.2 L13,-6 L8,0 L-8,0 Z"/>'+
   '<path class="pp-sail" d="M-6,-3.2 L8.6,-7.4 L6,-3.2 Z"/><path class="pp-sailf" d="M-6,-3.2 L8.6,-7.4"/><path class="pp-crease" d="M-6,-3.2 L-8,0 M6,-3.2 L8,0 M-9.4,-4.6 L-4,-1.4 M9.4,-4.6 L4,-1.4"/>',
  '납작한':'<path class="pp-face" d="M-14,-2.4 L14,-2.4 L11,0 L-11,0 Z"/><path class="pp-wing" d="M-14,-2.4 L-6,-3.2 L6,-3.2 L14,-2.4 Z"/><path class="pp-crease" d="M-6,-3.2 L-4.6,0 M6,-3.2 L4.6,0 M0,-3.2 L0,0"/>',
  '양끝이 뾰족한':'<path class="pp-wing" d="M-15,-9 L-8,0 L8,0 L15,-9 L7,-4 L-7,-4 Z"/><path class="pp-face" d="M-15,-9 L-7,-4 L7,-4 L15,-9 L9,0 L-9,0 Z"/>'+
   '<path class="pp-sail" d="M-6,-4 L0,-14 L6,-4 Z"/><path class="pp-saild" d="M0,-14 L6,-4 L1.6,-4 Z"/><path class="pp-crease" d="M-7,-4 L-9,0 M7,-4 L9,0 M0,-14 L0,-4 M-15,-9 L-5,-1.2 M15,-9 L5,-1.2"/>',
  '뒤집힌':'<path class="pp-face" d="M-7.4,-4.6 L7.4,-4.6 L12.6,0 L-12.6,0 Z"/><path class="pp-wing" d="M-7.4,-4.6 L-4,-5.4 L4,-5.4 L7.4,-4.6 Z"/><path class="pp-crease" d="M-7.4,-4.6 L-10,0 M7.4,-4.6 L10,0 M-3,-4.6 L-5,0 M3,-4.6 L5,0"/>'+
   '<path class="pp-sunk" d="M-5,1 L0,9 L5,1 Z"/>',
  '끝이 말려 올라간':'<path class="pp-wing" d="M-11,-6 L-8,0 L8,0 L11,-6 L6,-3.6 L-6,-3.6 Z"/><path class="pp-face" d="M-11,-6 L-6,-3.6 L6,-3.6 L11,-6 L8,0 L-8,0 Z"/>'+
   '<path class="pp-curl" d="M-11,-6 C-15.6,-6.4 -16.4,-11.8 -13,-12.6 C-10.6,-13.2 -9.6,-10.6 -11.4,-9.8 C-12.6,-9.4 -13,-10.8 -12.2,-11.2 M11,-6 C15.6,-6.4 16.4,-11.8 13,-12.6 C10.6,-13.2 9.6,-10.6 11.4,-9.8 C12.6,-9.4 13,-10.8 12.2,-11.2"/>'+
   '<path class="pp-sail" d="M-6,-3.6 L0,-13 L6,-3.6 Z"/><path class="pp-saild" d="M0,-13 L6,-3.6 L1.6,-3.6 Z"/><path class="pp-crease" d="M-6,-3.6 L-8,0 M6,-3.6 L8,0 M0,-13 L0,-3.6"/>'
 };
 const PAPER_ALL=Object.keys(PAPER),PSLOT=[[312,15,1.2],[362,18,1.28],[412,15,1.2]];
 function paperShapes(){
  const st=story();let k=st&&Array.isArray(st.known)?st.known.slice(0,3):null;
  if(!k&&st&&st.vars&&st.vars['아는 모양 셋'])k=String(st.vars['아는 모양 셋']).split(', ');
  if(!k||k.length<3||k.some(x=>!PAPER[x]))k=['돛이 접힌','양끝이 뾰족한','끝이 말려 올라간'];
  if(st&&st.vars&&st.vars['아는 모양 셋']){const order=String(st.vars['아는 모양 셋']).split(', ').filter(x=>k.includes(x));if(order.length===3)k=order;}   // 묘사에 적힌 순서대로 나란히
  return k;
 }
 const paperG=(shape,i)=>'<g class="pp" data-i="'+i+'"><g clip-path="url(#lfxBelow)"><g class="pp-ref"><g transform="scale(1 -1)">'+PAPER[shape]+'</g></g></g>'+
  '<g class="pp-up">'+PAPER[shape]+'<path class="pp-wet" d="M-9,0 L9,0"/></g><ellipse class="pp-wl"/></g>';
 LAYERS[49]={
  under(th){
   const n=N();let gl='';for(let i=0;i<10;i++)gl+='<path/>';
   return '<defs>'+(n?n.pattern('ppA','pp-a',{size:256,cell:38,oct:4,rgb:[210,226,238],lo:.6,hi:.9,stretch:[3.2,1],seed:491},300,70):'')+'</defs>'+
    (n?'<g class="pp-a"><rect x="-300" y="126" width="1700" height="80" fill="url(#ppA)" opacity=".2" clip-path="url(#lfxBelow)"/></g>':'')+'<g class="pp-gl">'+gl+'</g>';
  },
  surface(th){return '<g class="pp-boats">'+paperShapes().map(paperG).join('')+'</g>';},
  paint(el,c){
   const {t,a,surf}=c;
   const A=el.querySelector('.pp-a');if(A)A.setAttribute('transform','translate('+f1(-((t*2.6)%300))+' 0)');
   el.querySelectorAll('.pp-gl path').forEach((p,i)=>{const per=4+i%3,ph=((t+i*1.31)/per)%1,cyc=Math.floor((t+i*1.31)/per),x=180+((cyc*151+i*223)%440),y=surf(x,t,a)+4+(i%5)*8,w=8+(i%3)*7;
    p.setAttribute('d','M'+f1(x-w)+','+f1(y)+' Q'+f1(x)+','+f1(y-1)+' '+f1(x+w)+','+f1(y));p.style.opacity=(Math.sin(Math.PI*ph)*.4).toFixed(3);});
   el.querySelectorAll('.pp').forEach(g=>{const i=+g.dataset.i,[x0,dep,sc]=PSLOT[i];
    const x=x0+Math.sin(t*.32+i*1.9)*1.2,y=surf(x,t,a)+dep+Math.sin(t*1.5+i*2.1)*.5*a,tilt=Math.atan((surf(x+10,t,a)-surf(x-10,t,a))/20)*57*1.2+Math.sin(t*1.2+i*1.4)*3;
    g.querySelector('.pp-up').setAttribute('transform','translate('+f1(x)+' '+f1(y)+') rotate('+f2(tilt)+') scale('+sc+')');
    g.querySelector('.pp-ref').setAttribute('transform','translate('+f1(x)+' '+f1(y+.6)+') rotate('+f2(-tilt)+') scale('+sc+' '+f2(sc*.75)+')');
    const wl=g.querySelector('.pp-wl');wl.setAttribute('cx',f1(x));wl.setAttribute('cy',f1(y+.4));wl.setAttribute('rx',f1((13+Math.sin(t*1.7+i))*sc));wl.setAttribute('ry',f1(1.4*sc));
   });
  }
 };

 /* ───────── 21-50 · 숨 쉬는 호수 ─────────
    「물이 짙은 군청빛이다. 아주 큰 것이 숨 쉬는 소리가 난다. 물이 그 박자에 맞춰 부풀었다 가라앉는다.」
    · 물: 짙은 군청빛. 소리는 그리지 않는다.
    · 부풂과 가라앉음: 수면 전체가 일정한 박자(들숨 · 멈춤 · 날숨 · 쉼)로 크게 부풀었다 가라앉고, 배도 그대로 들렸다 내려앉는다.
      부풀 때는 둥글게 솟은 물등에 빛이 길게 맺히고, 가라앉을 때는 물이 바깥으로 밀려나며 가는 물결 줄이 퍼진다. */
 THEMES[50]={
  skyTop:'#020309',skyMid:'#080d24',skyHorizon:'#1c2a5a',moon:'#d8e0ff',
  seaTop:'#2c3f86',seaMid:'#17245a',seaBottom:'#03061a',
  crest:'#c8d4ff',swell:'#4a5ea8',hatch:'#d8e0ff',boat:'#020309',rim:'#9aa8e0',
  lamp:'#ffc055',lampCore:'#fff0c0',bob:.55,drift:.2
 };
 const BR_PER=7.6;
 function breath(t){   // 0(가라앉음) ~ 1(부풂). 들숨 3.0 · 멈춤 .7 · 날숨 3.0 · 쉼 .9
  const u=((t+5)%BR_PER);
  if(u<3)return sm(u/3);if(u<3.7)return 1;if(u<6.7)return 1-sm((u-3.7)/3);return 0;
 }
 const BR_X=470;
 const swellAt=(x,t)=>breath(t)*(.55+.45*Math.exp(-Math.pow((x-BR_X)/250,2)));
 LAYERS[50]={
  surfMod(x,t){return -7.5*swellAt(x,t);},
  under(th){
   const n=N();let sheen='',rip='';for(let i=0;i<5;i++)sheen+='<path/>';for(let i=0;i<8;i++)rip+='<path/>';
   return '<defs>'+(n?n.pattern('brA','br-a',{size:256,cell:44,oct:4,rgb:[150,170,255],lo:.58,hi:.9,stretch:[3,1],seed:503},320,72):'')+
     '<radialGradient id="brDome" cx=".5" cy="0" r="1"><stop stop-color="#8aa0ff" stop-opacity=".22"/><stop offset=".5" stop-color="#4a60c0" stop-opacity=".07"/><stop offset="1" stop-color="#4a60c0" stop-opacity="0"/></radialGradient></defs>'+
    '<g clip-path="url(#lfxBelow)">'+(n?'<g class="br-a"><rect x="-300" y="110" width="1700" height="96" fill="url(#brA)" opacity=".2"/></g>':'')+
    '<ellipse class="br-dome" cx="'+BR_X+'" rx="300" ry="60" fill="url(#brDome)"/>'+
    '<g class="br-sheen" fill="none" stroke="#c8d4ff" stroke-linecap="round">'+sheen+'</g><g class="br-rip" fill="none" stroke="#b8c6ff" stroke-linecap="round">'+rip+'</g></g>';
  },
  paint(el,c){
   const {t,a,surf}=c,b=breath(t),db=(breath(t+.05)-breath(t-.05))/.1;   // 부푸는 중(+) · 가라앉는 중(-)
   const A=el.querySelector('.br-a');if(A)A.setAttribute('transform','translate('+f1(-((t*2.2)%320))+' '+f1(-7*b)+') scale(1 '+f2(1+.12*b)+')');
   const D=el.querySelector('.br-dome');D.setAttribute('cy',f1(surf(BR_X,t,a)+2));D.style.opacity=f2(.4+.6*b);
   // 부풀 때: 솟은 물등을 따라 길게 맺히는 빛
   const rise=cl(db*1.6,0,1),fall=cl(-db*1.6,0,1);
   el.querySelectorAll('.br-sheen path').forEach((p,i)=>{const w=60+i*34,dy=2+i*3.4;let d='';
    for(let x=BR_X-w;x<=BR_X+w;x+=8)d+=(d?' L':'M')+x+','+f1(surf(x,t,a)+dy+Math.sin(x*.05+t*.6+i)*.4);
    p.setAttribute('d',d);p.setAttribute('stroke-width',f2(1.1-i*.15));p.style.opacity=((.15+.35*b)*(.5+.5*rise)*(1-i*.15)).toFixed(3);});
   // 가라앉을 때: 물이 바깥으로 밀려나며 퍼지는 가는 물결 줄(양옆으로)
   const u=((t+5)%BR_PER),since=u>=3.7?u-3.7:u+BR_PER-3.7;
   el.querySelectorAll('.br-rip path').forEach((p,i)=>{const side=i%2?1:-1,k=(since-(i>>1)*.55)/3.2;
    if(k<=0||k>=1){p.style.opacity='0';return;}
    const cx=BR_X+side*(40+k*300),half=16+k*24,dy=3+(i>>1)*4+k*6;let d='';
    for(let j=-4;j<=4;j++){const x=cx+j*half/4;d+=(d?' L':'M')+f1(x)+','+f1(surf(x,t,a)+dy+(1-Math.pow(j/4,2))*-1.2);}
    p.setAttribute('d',d);p.setAttribute('stroke-width',f2(.9-k*.5));p.style.opacity=(Math.sin(Math.PI*k)*.5).toFixed(3);});
  }
 };

 const css=
  '.lakefx[data-lake="46"]{background:#070808;border-color:#7a8480}.lakefx[data-lake="46"] .lfx-top{color:#f2f4f2}'+
  '.lakefx .fm-in{fill:#2a302d;fill-opacity:.45}.lakefx .fm-net{fill:none;stroke:#c8d0cc;stroke-width:.3;stroke-opacity:.35}'+
  '.lakefx .fm-beam{fill:#5a4a36;stroke:#2a2016;stroke-width:.25}.lakefx .fm-beam.far{fill:#4a3c2c}.lakefx .fm-beam.near{fill:#7a6248}'+
  '.lakefx .fm-plank{fill:none;stroke:#2a2016;stroke-width:.3}.lakefx .fm-float{fill:#1a1d1c;stroke:#d8dedb;stroke-width:.25;stroke-opacity:.5}'+
  '.lakefx .fm-post{fill:none;stroke:#3a2e20;stroke-linecap:round}.lakefx .fm-postref{fill:none;stroke:#3a2e20;stroke-opacity:.35;stroke-linecap:round}'+
  '.lakefx .fm-body,.lakefx .fm-sleeve{fill:#030404}.lakefx .fm-hood{fill:#000}.lakefx .fm-fold{fill:none;stroke:#2a302d;stroke-width:.35}'+
  '.lakefx .fm-pole{stroke:#151210;stroke-width:.7;stroke-linecap:round}.lakefx .fm-cup{fill:#0e0c0a}.lakefx .fm-load{fill:#050505;stroke:#e8ece9;stroke-width:.25}'+
  '.lakefx .fm-pail{fill:#1c1a17}.lakefx .fm-pailrim{stroke:#6a6458;stroke-width:.4}.lakefx .fm-drips circle{fill:#e8ece9}.lakefx .fm-dipring{fill:none;stroke:#eef2ef;stroke-width:.35}'+
  '.lakefx[data-lake="47"]{background:#000;border-color:#2a3246}.lakefx[data-lake="47"] .lfx-top{color:#c8cede}.lakefx[data-lake="47"] .lfx-horizon,.lakefx[data-lake="47"] .lfx-mist{opacity:.15}'+
  '.lakefx .dk-float{fill:#1a120a}.lakefx .dk-floatt{stroke:#5a4024;stroke-width:.5}.lakefx .dk-paper{fill:#f0b860}.lakefx .dk-rib{fill:none;stroke:#8a5a20;stroke-width:.35;stroke-opacity:.6}'+
  '.lakefx .dk-cap{fill:#2a1c0e}.lakefx .dk-flame{fill:#fff4d0}'+
  '.lakefx[data-lake="48"]{background:#08060c;border-color:#9a88b8}.lakefx[data-lake="48"] .lfx-top{color:#f6f0ff}'+
  '.lakefx .rb-wedge{fill:#3a3050;fill-opacity:.7}.lakefx .rb-edge{fill:none;stroke:#fbf6ff;stroke-width:.45;stroke-linecap:round}.lakefx .rb-way{fill-opacity:.55}'+
  '.lakefx[data-lake="49"]{background:#06090c;border-color:#6a7e90}.lakefx[data-lake="49"] .lfx-top{color:#eef4f8}'+
  '.lakefx .pp-face{fill:#efeee8;stroke:#8a9298;stroke-width:.3;stroke-linejoin:round}.lakefx .pp-wing{fill:#c4c8c6;stroke:#8a9298;stroke-width:.3;stroke-linejoin:round}'+
  '.lakefx .pp-sail{fill:#f6f5f0;stroke:#8a9298;stroke-width:.3;stroke-linejoin:round}.lakefx .pp-saild{fill:#d4d6d2}.lakefx .pp-sailf{fill:none;stroke:#8a9298;stroke-width:.35}'+
  '.lakefx .pp-crease{fill:none;stroke:#9aa2a8;stroke-width:.28}.lakefx .pp-curl{fill:none;stroke:#efeee8;stroke-width:1.1;stroke-linecap:round}'+
  '.lakefx .pp-wet{stroke:#7a8c9a;stroke-width:1.1;stroke-opacity:.55}.lakefx .pp-sunk{fill:#dfe4e6;opacity:.28}.lakefx .pp-ref{opacity:.32}'+
  '.lakefx .pp-wl{fill:none;stroke:#eef4f8;stroke-width:.4;stroke-opacity:.45}.lakefx .pp-gl path{fill:none;stroke:#eef4f8;stroke-width:.8;stroke-linecap:round}'+
  '.lakefx[data-lake="50"]{background:#01020a;border-color:#3a4a8a}.lakefx[data-lake="50"] .lfx-top{color:#e0e6ff}';
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
})();

 let voyage = 0;
 function createRoute(){ return shuffle(lakes).slice(0,3).map(lake=>lake.id); }
 function start(id){
   const lake=byId.get(id);
   state={current:id,scene:"event",voyage:++voyage,visited:[],result:null,lakeStory:makeStory014(lake)};
 }
 function scene(){
   const lake=byId.get(state.current), st=state.lakeStory;
   const raw=st.choices023||lake.scenes[st.step].choices;
   const choices=st.order.map(j=>j===0&&st.custom024&&st.waited>=4?"젓는다":format(raw[j].text,st.vars));
   return {id:lake.id, name:lake.id===8?"이름 없는 물길":lake.name, law:lake.law,
     description:format(lake.description,st.vars), text:st.sceneText, choices,
     turns:st.turns, limit:st.turnLimit, result:state.result, note:st.lastResult48};
 }
 function choose(index){
   if(!state.result && Number.isInteger(index)) storyChoice014(index);
   return state.result;
 }
 function mount(host, id=0){
   const lake = byId.get(id) || {id:0};
   host.innerHTML=panel(lake,!id);
   const el=host.firstElementChild;
   const calm=reduceMotion;
   const startAt=performance.now();
   const interval=1000/30;
   let frame, next=0;
   function draw(now){
     if(!el.isConnected)return;
     if(now>=next){
       paint(el,calm?8:(now-startAt)/1000);
       next=now+interval-1;
     }
     if(!calm)frame=requestAnimationFrame(draw);
   }
   draw(startAt);
   return ()=>cancelAnimationFrame(frame);
 }
 return {createRoute,start,scene,choose,mount};
})();
