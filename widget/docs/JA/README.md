# EdgeTX Switcher — 日本語

> このクイックガイドはAIの支援で翻訳したもので、ネイティブの確認は受けていません。完全版マニュアルは日本語でも用意しています（[ユーザーマニュアル](MANUAL.md)、[エディター](EDITOR.md)）。疑問がある場合は、英語版とフランス語版が正式な参照先です。

EdgeTXカラープロポの6つの発光ボタン SW1〜SW6 に複数ページの機能を割り当てる機能と、パソコン・スマートフォン・タブレットから設定できるビジュアルエディター（EdgeTX Switcher Config）です。無料のオープンソース（GPL-3.0）。RadioMaster TX15 MAX（EdgeTX 2.12.5）で実機確認済みです。

🔒 **ファイルと設定がお使いの端末の外に出ることはありません。** インターネットには何も送信されません。エディターのアドレスは入手時に1回使うだけで、その後は接続なしで動作します： https://edgetx-switcher.github.io/

## 1. プロポへのインストール

1. [ダウンロードページ](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest)から `EdgeTX-Switcher_v<バージョン>.zip` をダウンロードします。
2. 解凍し、中身をプロポのSDカードのルートにコピーします（`SCRIPTS` と `WIDGETS` フォルダーは自動的に統合されます）。
3. ユーザーマニュアルの [プロポへのインストール](MANUAL.md#プロポへのインストール) の章の手順 ② 〜 ⑥ に従うか、プロポをUSBで接続してエディターに任せてください。プロポのメッセージはこの言語に対応しています（`LANGUAGE = JA`）。

## 2. エディターのインストール（1回だけ）

**https://edgetx-switcher.github.io/** を開き、お使いの端末の手順に従います：

- **パソコン（ChromeまたはEdge）**: アドレスバー右側のインストールアイコン、またはブラウザーのメニュー →「ページをアプリとしてインストール」。
- **Android（Chrome）**: メニュー ⋮ →「アプリをインストール」。
- **iPhone・iPad（Safari）**: 共有 →「ホーム画面に追加」。Appleの制限：SafariはSDカードに書き込めません。その場合エディターはファイルをダウンロードするので、「ファイル」アプリまたはパソコンでカードにコピーしてください。
- **Mac（Safari 17以降）**: 「ファイル」メニュー →「Dockに追加」。
- FirefoxはWebページをインストールできません。[ダウンロードページ](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest)からオフライン版（`EdgeTX-Switcher-Config-App_v<バージョン>.zip`）を使ってください。

## 飛行前に

⚠️ 必ず地上で、プロペラを外してテストしてください。アーミングはプロポの物理スイッチに残してください。6ポジションセレクターのモードは試験的です。

## ヘルプ

- 完全版マニュアル：[ユーザーマニュアル](MANUAL.md) · [エディターのマニュアル](EDITOR.md)
- 正式な参照先：[English — User manual](../EN/MANUAL.md) · [English — Editor manual](../EN/EDITOR.md) · [Français — Manuel d’utilisation](../FR/MANUAL.md) · [Français — Manuel de l’éditeur](../FR/EDITOR.md)
- 問題・ご提案・他機種での動作報告：[Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose)ページ（英語またはフランス語でお書きください）。
