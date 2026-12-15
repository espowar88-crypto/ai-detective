# 문항 JSON 구조와 케이스 파일 001 초안

문항은 `game/content/case-001.json` 하나에 둔다. 코드는 이 파일을 읽어 화면을 만든다. 문장 id(`voice`)는 `docs/VOICE_SCRIPT.md`의 파일 이름과 같고, 음성 파일은 `game/assets/voice/<id>.mp3`이다. 파일이 없으면 같은 문장을 Web Speech API(ko-KR)로 읽는다.

> 아래 구조는 초안이다. 코드를 짜는 AI가 더 나은 구조를 찾으면 PR 본문에 제안하고, 바꾼 구조를 이 파일에 함께 고친다.

## 구조

```ts
type Level = 'da' | 'na' | 'ga';          // 다(기초) · 나 · 가(도전)

interface CaseFile {
  id: 'case-001';
  title: string;                           // "케이스 파일 001: 수상한 연락"
  introVoice: string;                      // "c001_intro"
  endVoice: string;                        // "c001_end"
  levels: Record<Level, Stage[]>;          // 단계마다 사건 3개
}

interface Stage {                          // 사건 하나 = 문제 2개
  id: 's1' | 's2' | 's3';
  title: string; titleVoice: string;      // "수상한 문자", "c001_s1_title"
  problems: Problem[];                     // 길이 2
}

type Problem = PickSms | FindClue | PhoneCall | PhoneJudge | ActStop | ActHandOver | ActBlock;

interface Base {
  id: string;                              // "da-s1-p1" 처럼 단계-사건-문제
  prompt: string; promptVoice: string;    // 화면 안내 문장과 음성 id
  hintAfter: 1 | 2 | 3;                    // 다=1, 나=2, 가=3번 틀리면 힌트
  preMark?: boolean;                       // 다 단계 첫 문제: 정답이 처음부터 반짝임
}

interface Sms { id: string; sender: string; body: string; voice: string; scam: boolean; image?: string; }

interface PickSms extends Base { type: 'pickSms'; options: Sms[]; }           // 이상한 문자 고르기
interface FindClue extends Base { type: 'findClue'; sms: Sms;                 // 돋보기로 단서 찾기 → 수첩 → 도장
  clues: { text: string; kind: ClueKind }[]; }                                 // text = 문자 속 정확한 글자
type ClueKind = 'money' | 'hurry' | 'link' | 'secret' | 'info' | 'fake';     // 음성 clue_<kind>

interface PhoneCall extends Base { type: 'phoneCall'; caller: string;         // 받기 밀기 → 말풍선 → 잡았다 → 끊기
  lines: { text: string; voice: string; catch?: ClueKind }[]; }               // catch 있는 말만 잡으면 정답
interface PhoneJudge extends Base { type: 'phoneJudge'; caller: string;       // 끊을까, 이야기해도 될까
  lines: { text: string; voice: string }[]; scam: boolean; }
interface ActStop extends Base { type: 'actStop'; }                            // 링크로 가는 손가락을 손바닥으로 막기
interface ActHandOver extends Base { type: 'actHandOver'; adults: string[]; } // 휴대폰을 어른에게 끌어 건네기
interface ActBlock extends Base { type: 'actBlock'; }                          // 차단 누르기
```

- 오답을 고르면 결과에 남길 한글 이름이 필요하다. 보기에는 늘 사람이 읽을 이름(`body`, `text`)이 있으므로 그것을 쓴다.
- 링크를 눌러 버리거나 정보를 말해 버리는 오답은 "시간 되감기" 장면으로 이어진다(c00_rewind).

## 케이스 파일 001 문항 초안

| 단계 | 사건 ① 수상한 문자 | 사건 ② 수상한 전화 | 사건 ③ 이제 어떻게 할까 |
| --- | --- | --- | --- |
| 다 | p1 pickSms: sms_d1(사기) vs sms_d2(괜찮음), preMark / p2 findClue: sms_d1, 단서 "돈을 보내세요"(money) | p1 phoneCall: call_d1~d2, 잡을 말 d2(info) / p2 phoneJudge: 할머니 ok1~ok3 → 이야기해요 | p1 actStop / p2 actHandOver(엄마·선생님) |
| 나 | p1 pickSms: sms_n1(사기)·sms_n2(괜찮음)·sms_n3(사기) 중 사기 하나를 고르는 문제 2개로 나눔 / p2 findClue: sms_n1, 단서 "빨리"(hurry), "여기를 눌러"(link) | p1 phoneCall: call_n1~n4, 잡을 말 n3(secret·info), n4(hurry) / p2 phoneJudge: 할머니 → 이야기해요 | p1 actStop / p2 actBlock |
| 가 | p1 pickSms: sms_g1·sms_g2(사기)·sms_g3(괜찮음) 중 괜찮은 문자 고르기 / p2 findClue: sms_g1, 단서 "엄마야 … 친구 폰"(fake), "급하니까"(hurry), "말하지 말고"(secret), "카드 사진"(info) | p1 phoneCall: call_g1~g5, 잡을 말 g1(fake)·g3(hurry)·g4(info)·g5(secret) / p2 phoneJudge: call_g 일부 다시 듣고 → 끊어요 | p1 actHandOver / p2 actBlock |

- 문장과 음성 id는 `docs/VOICE_SCRIPT.md`에 있다. 화면 문자에는 "○○택배", "○○초등학교"처럼 쓰고 음성은 "동그라미"로 읽는다.
- 번호는 010-0000-0000, 링크는 `example.com`만 쓴다.
- 확정 전 초안이다. 선생님이 문장을 고치면 이 표와 JSON을 함께 맞춘다.
