import { Chess } from "chess.js";

export interface ChessPiece {
  type: "p" | "r" | "n" | "b" | "q" | "k";
  color: "w" | "b";
  square: string;
}

// Cleans the raw space-separated move list (removes move numbers like 1., 2.)
export function cleanMoves(movesStr: string): string[] {
  return movesStr
    .split(/\s+/)
    .filter(token => token && !token.includes(".") && !/^\d+$/.test(token));
}

// Reconstructs the 8x8 chess board state at a specific move index
export function getBoardAtMove(movesStr: string, moveIndex: number): {
  board: (ChessPiece | null)[][];
  lastMoveFrom: string | null;
  lastMoveTo: string | null;
  capturedPiece: string | null;
} {
  const chess = new Chess();
  const rawMoves = cleanMoves(movesStr);
  const maxMoves = Math.min(moveIndex, rawMoves.length);

  let lastMoveFrom: string | null = null;
  let lastMoveTo: string | null = null;

  for (let i = 0; i < maxMoves; i++) {
    try {
      const moveResult = chess.move(rawMoves[i]);
      if (i === maxMoves - 1 && moveResult) {
        lastMoveFrom = moveResult.from;
        lastMoveTo = moveResult.to;
      }
    } catch (e) {
      console.error("Invalid move in sequence:", rawMoves[i], e);
      break;
    }
  }

  // chess.board() returns an 8x8 matrix
  // Convert standard chess.js board output to our typed output
  const rawBoard = chess.board();
  const board: (ChessPiece | null)[][] = rawBoard.map((row, rIdx) => {
    return row.map((square, cIdx) => {
      if (!square) return null;
      return {
        type: square.type,
        color: square.color,
        square: square.square,
      };
    });
  });

  return {
    board,
    lastMoveFrom,
    lastMoveTo,
    capturedPiece: null,
  };
}

// Maps chess.js piece types to elegant solid unicode symbols
export function getPieceSymbol(type: "p" | "r" | "n" | "b" | "q" | "k"): string {
  const symbols = {
    p: "♟",
    r: "♜",
    n: "♞",
    b: "♝",
    q: "♛",
    k: "♚",
  };
  return symbols[type] || "";
}

// Returns standard square notation for row and column indices
export function getSquareName(row: number, col: number): string {
  const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];
  return `${files[col]}${ranks[row]}`;
}
