# コンウェイのライフゲーム

## 概要

コンウェイのライフゲームは、1970年にイギリスの数学者ジョン・ホートン・コンウェイが考案したセルオートマトンです。非常にシンプルなルールから複雑で予測不可能なパターンが生まれることで知られています。

## 基本ルール

### ゲームの舞台

- **グリッド**: 2次元の格子状のマス目
- **セル**: 各マス目。「生」または「死」の2状態を持つ
- **世代**: 1ステップの時間単位。各世代でセルの状態が更新される

### 隣接セルの定義

各セルには8つの隣接セル（周囲8マス）があります：

```
[NW] [N] [NE]
[W]  [*]  [E]
[SW] [S] [SE]
```

### 4つのルール

次の世代への遷移は、**周囲8マスの生きているセルの数**によって決まります：

1. **誕生（Birth）**
   - 死んでいるセルに、生きている隣接セルが **ちょうど3つ** ある
   - → 次の世代で誕生（生になる）

2. **生存（Survival）**
   - 生きているセルに、生きている隣接セルが **2つまたは3つ** ある
   - → 次の世代でも生存

3. **過疎（Underpopulation）**
   - 生きているセルに、生きている隣接セルが **1つ以下** しかない
   - → 次の世代で死亡（孤独死）

4. **過密（Overpopulation）**
   - 生きているセルに、生きている隣接セルが **4つ以上** ある
   - → 次の世代で死亡（過密死）

### ルールの簡略表現

```
生きているセル:
  - 隣接セル 0-1個 → 死亡（過疎）
  - 隣接セル 2-3個 → 生存
  - 隣接セル 4-8個 → 死亡（過密）

死んでいるセル:
  - 隣接セル 3個 → 誕生
  - それ以外 → 死んだまま
```

## アルゴリズム実装

### 基本アルゴリズム

```typescript
function getNextCellState(
  currentState: boolean,
  aliveNeighbors: number
): boolean {
  if (currentState) {
    // 生きている場合: 2-3個で生存、それ以外は死亡
    return aliveNeighbors === 2 || aliveNeighbors === 3
  } else {
    // 死んでいる場合: ちょうど3個で誕生
    return aliveNeighbors === 3
  }
}
```

### 1行で表現

```typescript
// より簡潔に
function getNextCellState(
  currentState: boolean,
  aliveNeighbors: number
): boolean {
  return aliveNeighbors === 3 || (currentState && aliveNeighbors === 2)
}
```

### 隣接セルのカウント

```typescript
function countAliveNeighbors(
  cells: boolean[][],
  row: number,
  col: number
): number {
  const rows = cells.length
  const cols = cells[0].length
  let count = 0

  // 8方向をチェック
  const directions = [
    [-1, -1], [-1, 0], [-1, 1],  // 上の3マス
    [0, -1],           [0, 1],   // 左右
    [1, -1],  [1, 0],  [1, 1],   // 下の3マス
  ]

  for (const [dr, dc] of directions) {
    const newRow = row + dr
    const newCol = col + dc

    // グリッドの範囲内かチェック
    if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
      if (cells[newRow][newCol]) {
        count++
      }
    }
  }

  return count
}
```

### 次世代の計算

```typescript
function nextGeneration(cells: boolean[][]): boolean[][] {
  const rows = cells.length
  const cols = cells[0].length

  // 新しいグリッドを作成（immutable更新）
  const newCells: boolean[][] = []

  for (let row = 0; row < rows; row++) {
    newCells[row] = []
    for (let col = 0; col < cols; col++) {
      const aliveNeighbors = countAliveNeighbors(cells, row, col)
      const currentState = cells[row][col]
      newCells[row][col] = getNextCellState(currentState, aliveNeighbors)
    }
  }

  return newCells
}
```

## 境界の扱い

### 有限グリッド（今回の実装）

グリッドの端は「壁」として扱い、その外側にはセルが存在しないものとする。

```typescript
// 範囲外は無視
if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
  // 範囲内のみカウント
}
```

### トーラス（別の実装方法）

グリッドの端をループさせる（上端と下端、左端と右端がつながる）。

```typescript
// 範囲外はループ
const newRow = (row + dr + rows) % rows
const newCol = (col + dc + cols) % cols
```

今回は**有限グリッド**を採用します。

## 有名なパターン

### 静止パターン（Still Life）

一度形成されると変化しないパターン。

**ブロック（Block）**:
```
██
██
```

**ボート（Boat）**:
```
██
█ █
 █
```

### 振動子（Oscillator）

周期的に同じ形に戻るパターン。

**ブリンカー（Blinker）** - 周期2:
```
世代1:  世代2:
        █
███  →  █
        █
```

**トード（Toad）** - 周期2:
```
世代1:    世代2:
 ███       █
███     →  █ █
          █ █
            █
```

### 移動パターン（Spaceship）

形を保ちながら移動するパターン。

**グライダー（Glider）**:
```
世代1:   世代2:   世代3:   世代4:
 █       █        █ █
  █       ██       █       ██
███  →    █   →   ███  →  █   → ...
                            █
```

斜め45度方向に移動し続ける。

### その他の有名パターン

- **ビーハイブ（Beehive）** - 静止パターン
- **パルサー（Pulsar）** - 周期3の振動子
- **グライダー銃（Glider Gun）** - グライダーを無限に生成

## チェックボックス実装のポイント

### チェックボックスの利用

- **checked 属性** = セルが生きているかどうか
- **クリック** = ユーザーが手動でセルの生死を切り替え
- **世代更新** = プログラムで全セルの状態を一斉に計算・更新

### 実装上の注意点

1. **同時更新**
   - 全セルの次世代を計算してから、一斉に更新
   - 1つずつ更新すると、後のセルが更新済みセルを参照してしまう

2. **Immutable更新**
   - Reactでは新しい配列を作成して setState
   - 元の配列を直接変更しない

3. **パフォーマンス**
   - グリッドが大きいと計算量が増える（O(rows × cols)）
   - 50×50 = 2,500セル程度なら問題なし
   - 100×100以上は最適化が必要かも

### 実装の流れ

1. **初期状態の作成**
   ```typescript
   const [cells, setCells] = useState(() =>
     Array(rows).fill(null).map(() =>
       Array(cols).fill(false)
     )
   )
   ```

2. **セルのトグル**
   ```typescript
   const toggleCell = (row: number, col: number) => {
     setCells(prev => prev.map((r, i) =>
       i === row
         ? r.map((c, j) => j === col ? !c : c)
         : r
     ))
   }
   ```

3. **世代更新**
   ```typescript
   const nextGeneration = () => {
     setCells(prev => calculateNextGeneration(prev))
   }
   ```

4. **自動再生**
   ```typescript
   useEffect(() => {
     if (isPlaying) {
       const timer = setInterval(nextGeneration, speed)
       return () => clearInterval(timer)
     }
   }, [isPlaying, speed])
   ```

## 学習のポイント

1. **シンプルなルールから複雑さが生まれる** - 計算論、複雑系の理解
2. **2次元配列の操作** - データ構造の実践
3. **状態管理** - Reactの状態管理パターン
4. **アルゴリズム実装** - 隣接セルの探索、世代更新ロジック
5. **UI/UXの設計** - インタラクティブなアプリケーション設計

## 参考リンク

- [Wikipedia - Conway's Game of Life](https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life)
- [LifeWiki - パターンのデータベース](https://conwaylife.com/wiki/Main_Page)
