---
title: ゲーム一覧
section: explanation
order: 16
description: 52種類すべてのゲームを、系統とキーで一覧にします。
---

## 系統ごと

| 系統 | ゲーム |
| --- | --- |
| 五目並べ系 | Gomoku (`freestyle`), Tournament Gomoku (`standard`), Renju (`renju`), Omok (`omok`), Caro (`caro`), Connect6 (`connect6`), Misère Five (`misereFive`), Hex Five (`hexFive`) |
| 石を取る | Ninuki-renju (`ninuki`), Sannuki-renju (`sannuki`) |
| 落とす | Drop Four (`dropFour`), Ring Drop (`ringDrop`), Hole Drop (`holeDrop`), Hot Drop (`hotDrop`), Clear Drop (`clearDrop`), Giveaway Drop (`giveawayDrop`), Edge Drop (`edgeDrop`), Wormhole Drop (`wormDrop`) |
| 小さい盤 | Tic-tac-toe (`tictactoe`), Wild Tic-tac-toe (`wildTicTacToe`), Notakto (`notakto`), Trap Three (`trapThree`), Square Four (`squareFour`), Maker and Breaker (`makerBreaker`), Nine Men's Morris (`nineMensMorris`) |
| 変わった盤 | Toroidal Five (`toroidalFive`), Obstacle Five (`obstacleFive`), Scattered Rocks (`scatteredRocks`), Rockfall (`rockfall`), Domino Five (`dominoFive`), Block Five (`blockFive`), Twist Five (`twistFive`), Twist Four (`twistFour`) |
| 駒を動かす | Breakthrough (`breakthrough`), Lines of Action (`linesOfAction`), Amazons (`amazons`) |
| 石を返す | Reversi (`reversi`), Classic Reversi (`classicReversi`), Anti-Reversi (`antiReversi`), Mini Reversi (`miniReversi`), Grand Reversi (`grandReversi`), Honeycomb (`honeycomb`) |
| 競走 | Halma (`halma`), Chinese Checkers (`chineseCheckers`) |
| つなぐ・地を取る | Hex (`hex`), Go (`go`) |
| チェッカーとドラフツ | Checkers (`checkers`), International Draughts (`internationalDraughts`), Brazilian Draughts (`brazilianDraughts`), Canadian Checkers (`canadianCheckers`), Russian Draughts (`russianDraughts`), Pool Checkers (`poolCheckers`) |

かっこ内のキーがそのゲームの`RuleVariant`です。`RULE_VARIANT_LIST`はすべてのゲームを並べ、`boardSizesFor(variant)`は使える盤の大きさを、`VARIANT_SPECS[variant]`はルールの行を返します。

エンジンは、わざと名前やルール文を持っていません。それらは、ゲームを見せるアプリが自分の言葉と言語で持つものです。上の名前は[Itsutsu](https://itsutsu.com/games)で使っているものです。
