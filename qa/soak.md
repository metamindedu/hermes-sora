# 소라 데스크톱 반복 부하 검사

`qa/soak.cjs`는 **현재 체크아웃의 `newmeta-sora/desktop/plugin.js`**를 한 번 읽어 실제 React·React DOM 프로덕션 빌드와 함께 메모리에서 번들링한다. `src`를 다시 패키징하지 않는다. 출력 `sha256`이 시험하려는 패키지 파일의 해시인지 먼저 확인한다.

## 실행

별도 `FIXTURE_DIR/node_modules`에 `react`, `react-dom`, `esbuild`, `playwright-core`가 준비되어 있어야 한다. 기준 조합은 각각 19.2.7, 19.2.7, 0.28.1, 1.55.0이다. 브라우저 경로는 `SORA_CHROME` 환경 변수 → Windows 기본 Chrome → Playwright 기본 Chromium 순이다. 설치나 다운로드는 하지 않는다.

```sh
node --check qa/soak.cjs
node qa/soak.cjs "$FIXTURE_DIR" 100 --bundle-only
node qa/soak.cjs "$FIXTURE_DIR" 100
```

- `--bundle-only`는 번들 생성과 JS 구문 분석만 한다. 브라우저는 열지 않으며 `mode: "bundle-only"`는 누수 검사 결과가 아니다.
- 마지막 명령은 새 headless 브라우저에서 실행한다. 두 번째 인수는 워밍업을 제외한 양의 정수(기본 100)다. 더 작은 값은 연동 점검용이다. 브라우저 실행 후 5분이 지나면 중단한다. stdout에는 JSON 한 건만 출력하며 실패 시 종료 코드는 1이다.
- 실제 앱·프로필·게이트웨이에 연결하지 않는다. 오프라인 컨텍스트에서 `crypto.randomUUID()`에 필요한 보안 문서 한 건만 `.invalid` 주소에 메모리로 응답한다. 다른 요청과 WebSocket은 차단한다. CSP 위반, `fetch`, 새 창 및 외부로 나가는 SDK 호출도 검사한다. SDK의 테마, 저장소, 채팅 타일, 닫힌 게이트웨이, 날씨 조회 결과는 테스트 대역이다. 실제 `queryFn`과 날씨 제공자는 실행하지 않는다.

## 한 회가 검사하는 것

같은 페이지와 React 루트를 유지한 채 플러그인을 등록하고 1→2→3→4분할로 늘린다. 맑음→비→눈→황사로 바꾸면서 하늘 캔버스 수·레이아웃·준비 상태, 날씨 레이어와 HUD를 확인한다. 회차마다 12개 풍경을 순환하고 통합·개별 배경을 번갈아 쓴다. 4분할에서 15분을 건너뛰고 SDK 주기 콜백이 작동했는지 확인한다.

배경 모달에서 비 또는 눈을 선택하고 하루 재생을 시작·중지한다. 장면 또는 3막 연속 재생의 위치가 진행되고 일시정지 중 고정되며 재개 후 증가해야 한다. 절반은 정지·닫기 후, 나머지는 재생 중에 React 트리를 내리고 SDK 정리 콜백을 역순으로 실행한다. 즉시, 그리고 모의 1초 뒤에 `postDispose`의 예약 타이머·RAF, SDK 구독, 연결된 캔버스와 모달·타일·가림막, 외부 호출 시도가 모두 0이어야 한다. 매회 다음 등록 전에 검사하고 위반 시 해당 `iteration`에서 중단한다.

## 결과 해석

- `mode: "soak"`, `ok: true`, `completedCycles === requestedCycles`, `blockedRequests: 0`, 빈 `errors`를 함께 확인한다. `iteration`에는 워밍업 12회가 포함된다.
- `samples`의 0회는 워밍업 직후다. 이후 10회 단위와 마지막 회에 같은 정리 상태에서 실제 화면 프레임 두 번을 기다리고 CDP 강제 GC를 두 번 수행한다. `heapBytes`는 V8 사용량, `documents`·`nodes`·`listeners`는 Chromium 문서·DOM 노드·JS 이벤트 리스너 계수다. React 루트 등 고정 비용을 포함하므로 0이 아닌 **증가량**을 본다.
- `liveCanvases`는 `document.createElement`로 만든 HTML 캔버스 중 GC 후에도 `WeakRef`로 관찰되는 개수다. 분리된 미리보기·파노라마 캔버스도 포함할 수 있다. 연결된 캔버스는 `postDispose.canvases`로 따로 검사한다. `made`, `pulses`, `fired`는 워밍업 포함 누적치, `peakCanvases`는 검사 지점에서 본 최대 연결 수다.
- `delta`는 마지막 표본에서 0회 표본을 뺀 값이다. 회귀 경보 기준(`limits`)은 힙 +2 MiB, 노드 +50, 리스너 +8, 문서 +0, 생존 캔버스 +2 초과다. 이는 경험적 진단 기준이지 무누수 보증이 아니다. 통과해도 중간 표본이 계속 증가하면 같은 환경에서 횟수를 늘려 재검사한다.
- `totalWallMs`는 시작부터 브라우저 종료까지의 실제 경과 시간, `warmupWallMs`·`measuredWallMs`는 워밍업·본 시험의 실제 경과 시간이다. `simulatedMs`는 워밍업 이후 Playwright 시계의 차이다. `runFor`는 짧은 애니메이션 구간을 실행하지만 `fastForward`는 밀린 주기 콜백을 합쳐서 실행한다. 100회에서 15분씩 건너뛴 **모의 25시간**은 실제 25시간 연속 렌더링이 아니다. 실제 장기 상주, GPU/프로세스 전체 메모리, 네이티브 SDK 및 실서비스 통신은 이 시험의 검증 범위 밖이다.
