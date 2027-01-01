# EdgeTX Switcher — 한국어

> 이 빠른 안내서는 AI의 도움으로 번역되었으며 원어민의 검수를 받지 않았습니다. 전체 설명서는 한국어로도 제공됩니다([사용 설명서](MANUAL.md), [편집기](EDITOR.md)). 의문이 있으면 영어판과 프랑스어판이 기준입니다.

EdgeTX 컬러 송신기의 조명 버튼 6개(SW1~SW6)에 여러 페이지의 기능을 지정하는 기능과, 컴퓨터·스마트폰·태블릿에서 설정할 수 있는 비주얼 편집기(EdgeTX Switcher Config)입니다. 무료 오픈 소스(GPL-3.0)이며, RadioMaster TX15 MAX(EdgeTX 2.12.5)에서 실제로 시험했습니다.

🔒 **파일과 설정은 사용하시는 기기 밖으로 나가지 않습니다.** 인터넷으로 아무것도 전송되지 않습니다. 편집기 주소는 편집기를 받을 때 한 번만 사용하며, 그 뒤에는 연결 없이 작동합니다: https://edgetx-switcher.github.io/

## 1. 편집기 설치(한 번만)

**https://edgetx-switcher.github.io/**를 열고 사용하시는 기기의 단계를 따르세요:

- **컴퓨터(Chrome 또는 Edge)**: 주소창 오른쪽의 설치 아이콘, 또는 브라우저 메뉴 → “페이지를 앱으로 설치”.
- **Android(Chrome)**: 메뉴 ⋮ → “앱 설치”.
- **iPhone 및 iPad(Safari)**: 공유 → “홈 화면에 추가”. Apple의 제한: Safari는 SD 카드에 쓸 수 없습니다. 이 경우 편집기가 파일을 내려받으니, 파일 앱이나 컴퓨터로 카드에 복사하세요.
- **Mac(Safari 17 이상)**: 파일 메뉴 → “Dock에 추가”.
- Firefox는 웹 페이지를 설치하지 못합니다. [다운로드 페이지](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest)에서 오프라인 버전(`EdgeTX-Switcher-Config-App_v<버전>.zip`)을 사용하세요.

> ⚠️ **Facebook, Messenger 또는 다른 앱에서 페이지를 여셨습니까?** 그곳에서는 편집기를 설치할 수 없습니다. **⋮** 을 누른 다음 **외부 브라우저에서 열기**를 누르거나, 주소를 Chrome(iPhone에서는 Safari)에 복사하십시오.

## 2. 송신기에 설치

설치는 모두 편집기가 합니다. 송신기에서 설정할 것은 없습니다. ([송신기에 설치](MANUAL.md#송신기에-설치))

1. 송신기를 USB로 연결하고(**USB 저장소 (SD)** 모드) **새 프로젝트**를 누른 다음 송신기를 고르십시오. 편집기가 송신기의 파일을 사용하시는 기기로 복사합니다.
2. EdgeTX Switcher Config에서 프로젝트를 열고 버튼을 준비한 다음 **저장 · 내보내기 > 저장**을 고르십시오.
3. 처음에는 EdgeTX Switcher를 **송신기의 어디에** 둘지 고르고(그림 참고) 확인하십시오.
4. 송신기를 USB로 연결하고(**USB 저장소 (SD)** 모드) **저장 · 내보내기 > 사본 내보내기…**에서 송신기를 고르십시오. 편집기는 먼저 설정을 읽습니다. 설치를 막는 것이 있으면 무엇을 바꿔야 하는지 알려 주고 아무것도 쓰지 않습니다.
5. 복사가 끝나면 편집기가 버튼이 송신기의 어느 화면에 있는지 알려 줍니다. 송신기를 꺼내기 한 뒤 뽑고, 그 화면까지 밀어서 이동한 다음 [확인](MANUAL.md#-확인)으로 넘어가십시오.

편집기를 쓰지 않으시겠습니까? [부록: 직접 설치](MANUAL.md#부록-직접-설치)를 보십시오.

## 비행 전에

⚠️ 항상 지상에서 프로펠러를 제거하고 시험하세요. 시동(암 상태)은 송신기의 물리 스위치에 두세요. 6위치 선택기 모드는 실험적입니다.

## 도움말

- 전체 설명서: [사용 설명서](MANUAL.md) · [편집기 설명서](EDITOR.md)
- 기준 문서: [English — User manual](../EN/MANUAL.md) · [English — Editor manual](../EN/EDITOR.md) · [Français — Manuel d’utilisation](../FR/MANUAL.md) · [Français — Manuel de l’éditeur](../FR/EDITOR.md)
- 문제, 아이디어, 다른 송신기 보고: [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) 페이지(영어 또는 프랑스어로 작성해 주세요).
