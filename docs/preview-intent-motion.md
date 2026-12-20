# 미리보기 전용 개화 설계와 동작

/preview#fxtest 에서 ‘개화 E.G.O 행적 시험’을 열고 네 예시를 선택합니다. ‘전투 동작’을 누르면 공격 강도를 바꿀 수 있습니다. 실제 캐릭터는 관리의 외형에서 확인합니다.

## 로컬 생성 지침

- 기초 무기는 누적 사용량, 무기별 숙련, 행적, 성격으로 고른다. 이름을 정하지 않는다.
- 징조 시점의 기록과 현재까지의 변화량을 비교한다. 구조, 호위, 정밀, 수색, 부상, 재도전, 관리, 단체 출동을 살피고 마음에 간직한 대상과 상실 이후의 선택에 가중치를 둔다. 이전 사무소의 유일한 생존자라는 사실은 해당 기록이 있을 때만 인용한다.
- 가까운 두 학습 사례와 행동 점수를 합산한다. 손을 보호하는 면, 방향을 가늠할 끝, 상처를 잇는 접합부, 돌아갈 곳을 비추는 틈 중 우세한 기능을 선택한다. 파지점은 고정하고 실루엣을 바꾼다. 추가 장식을 쌓지 않는다.
- 개화 시점에 해석과 치수를 저장한다. 이후 행적으로 이미 개화한 이름과 형상을 다시 쓰지 않는다.

BloomIntent.plan은 구조화된 입력을 읽는다. prompt는 결과의 설명이며 외부 언어 모델 호출은 없다. 새로운 독립 메시 생성기는 환도, 장창, 외날도끼, 등불을 지원한다. 나머지 계열은 기존 생성기의 단면, 가드, 마감 입력을 조정한다. 관련 증거가 없거나 기존에 완성된 설계라면 원래 분류 결과를 보존한다.

## 동작 참고 이미지

- [검도](https://en.wikipedia.org/wiki/Kendo), [펜싱](https://en.wikipedia.org/wiki/Fencing), [사브르](https://en.wikipedia.org/wiki/Sabre_(fencing))의 양손 겨눔, 뻗기와 복귀
- [궁도](https://en.wikipedia.org/wiki/Ky%C5%ABd%C5%8D), [양궁](https://en.wikipedia.org/wiki/Archery), [공기소총](https://en.wikipedia.org/wiki/10_metre_air_rifle)의 앞손 지지와 어깨선
- [권투](https://en.wikipedia.org/wiki/Boxing), [에스크리마](https://en.wikipedia.org/wiki/Eskrima), [톤파](https://en.wikipedia.org/wiki/Tonfa), [사슬낫](https://en.wikipedia.org/wiki/Kusarigama)의 몸통과 손, 무기 구조

미리보기의 전투원은 3D 관절 모델을 쓴다. 골반과 어깨 회전, 손의 뻗기, 무기 회전과 회수를 서로 다른 시점에 진행한다. 두 손의 간격을 유지한 채 손잡이를 팔이 닿는 거리 안에 두고 팔꿈치를 계산한다. 투사체와 특수 적은 별도 연출을 유지한다. 머리는 뒤통수와 목덜미를 기준으로 그리며 색과 형태별 캔버스를 재사용한다. 무성은 균등 분포를 유지한다.

## 검증

번들은 node tools/pack-preview.mjs 로 갱신한다. node --test tests/*.mjs 로 테스트하고 tests/bloom-visibility.py 로 WebGL 사용 및 비활성 상태의 미리보기를 확인한다.
