#!/usr/bin/env node
const readline = require('readline-sync');

const WIN_COMBINATIONS = [
  [0,1,2],[3,4,5],[6,7,8], // linhas
  [0,3,6],[1,4,7],[2,5,8], // colunas
  [0,4,8],[2,4,6]          // diagonais
];

function displayBoard(board) {
  console.log(`
 ${board[0]} | ${board[1]} | ${board[2]}
---+---+---
 ${board[3]} | ${board[4]} | ${board[5]}
---+---+---
 ${board[6]} | ${board[7]} | ${board[8]}
  `);
}

function createEmptyBoard() {
  return ['1','2','3','4','5','6','7','8','9'];
}

function isWinner(board, mark) {
  return WIN_COMBINATIONS.some(combo => combo.every(i => board[i] === mark));
}

function isFull(board) {
  return board.every(cell => cell === 'X' || cell === 'O');
}

function askPosition(player, board) {
  while (true) {
    const input = readline.question(`Jogador ${player} (${player === '1' ? 'X' : 'O'}), escolha uma posição (1-9): `);
    if (!/^[1-9]$/.test(input)) {
      console.log('Entrada inválida. Digite um número entre 1 e 9.');
      continue;
    }
    const pos = parseInt(input, 10) - 1;
    if (board[pos] === 'X' || board[pos] === 'O') {
      console.log('Posição já ocupada. Escolha outra.');
      continue;
    }
    return pos;
  }
}

function playGame() {
  const board = createEmptyBoard();
  let currentPlayer = '1'; // player 1 -> X, player 2 -> O
  let currentMark = 'X';
  console.clear();
  console.log('Bem-vindo ao Jogo da Velha!');
  displayBoard(board);

  while (true) {
    const pos = askPosition(currentPlayer, board);
    board[pos] = currentMark;
    console.clear();
    displayBoard(board);

    if (isWinner(board, currentMark)) {
      console.log(`Jogador ${currentPlayer} (${currentMark}) venceu!`);
      break;
    }
    if (isFull(board)) {
      console.log('Empate!');
      break;
    }

    // alterna jogador
    if (currentPlayer === '1') {
      currentPlayer = '2';
      currentMark = 'O';
    } else {
      currentPlayer = '1';
      currentMark = 'X';
    }
  }
}

function main() {
  while (true) {
    playGame();
    const again = readline.question('Deseja jogar novamente? (s/N): ');
    if (!/^s(es)?$/i.test(again)) {
      console.log('Obrigado por jogar! Até a próxima.');
      break;
    }
    console.clear();
  }
}

main();