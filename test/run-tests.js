import assert from "node:assert/strict";

import {
  DIRECTIONS,
  canTurn,
  createInitialState,
  placeFood,
  queueDirection,
  stepGame,
  togglePause
} from "../src/game-logic.js";

const tests = [];

function test(name, callback) {
  tests.push({ name, callback });
}

test("initial state is centered with food off the snake", () => {
  const state = createInitialState({ width: 12, height: 12, tickMs: 140 }, () => 0);

  assert.equal(state.snake.length, 3);
  assert.deepEqual(state.snake[0], { x: 6, y: 6 });
  assert.equal(state.status, "ready");
  assert.notDeepEqual(state.food, state.snake[0]);
});

test("queueDirection prevents reversing into the snake", () => {
  const state = createInitialState();
  const updated = queueDirection(state, DIRECTIONS.left);

  assert.equal(updated.queuedDirection, state.queuedDirection);
  assert.equal(canTurn(DIRECTIONS.right, DIRECTIONS.left), false);
});

test("stepGame moves the snake one cell in the active direction", () => {
  const moved = stepGame(
    {
      ...createInitialState(),
      status: "running"
    },
    () => 0
  );

  assert.deepEqual(moved.snake[0], { x: 7, y: 6 });
  assert.equal(moved.score, 0);
});

test("stepGame grows and increments score when food is eaten", () => {
  const initial = createInitialState();
  const state = {
    ...initial,
    status: "running",
    food: { x: 7, y: 6 }
  };

  const next = stepGame(state, () => 0);

  assert.equal(next.snake.length, 4);
  assert.equal(next.score, 1);
  assert.notDeepEqual(next.food, { x: 7, y: 6 });
});

test("stepGame detects wall collisions", () => {
  const state = {
    config: { width: 4, height: 4, tickMs: 140 },
    snake: [
      { x: 3, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 1 }
    ],
    direction: DIRECTIONS.right,
    queuedDirection: DIRECTIONS.right,
    food: { x: 0, y: 0 },
    score: 0,
    status: "running"
  };

  const next = stepGame(state, () => 0);
  assert.equal(next.status, "game-over");
});

test("stepGame detects self collisions while allowing tail movement", () => {
  const collidingState = {
    config: { width: 5, height: 5, tickMs: 140 },
    snake: [
      { x: 2, y: 2 },
      { x: 2, y: 1 },
      { x: 1, y: 1 },
      { x: 1, y: 2 }
    ],
    direction: DIRECTIONS.left,
    queuedDirection: DIRECTIONS.up,
    food: { x: 4, y: 4 },
    score: 0,
    status: "running"
  };

  const collision = stepGame(collidingState, () => 0);
  assert.equal(collision.status, "game-over");

  const tailMoveState = {
    config: { width: 5, height: 5, tickMs: 140 },
    snake: [
      { x: 2, y: 2 },
      { x: 1, y: 2 },
      { x: 1, y: 3 },
      { x: 2, y: 3 }
    ],
    direction: DIRECTIONS.right,
    queuedDirection: DIRECTIONS.down,
    food: { x: 4, y: 4 },
    score: 0,
    status: "running"
  };

  const safeMove = stepGame(tailMoveState, () => 0);
  assert.equal(safeMove.status, "running");
  assert.deepEqual(safeMove.snake[0], { x: 2, y: 3 });
});

test("placeFood returns null when the board is full", () => {
  const snake = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 0, y: 1 },
    { x: 1, y: 1 }
  ];

  const food = placeFood(snake, { width: 2, height: 2, tickMs: 140 }, () => 0);
  assert.equal(food, null);
});

test("togglePause flips between paused and running but leaves terminal states alone", () => {
  const running = { ...createInitialState(), status: "running" };
  assert.equal(togglePause(running).status, "paused");
  assert.equal(togglePause({ ...running, status: "paused" }).status, "running");
  assert.equal(togglePause({ ...running, status: "game-over" }).status, "game-over");
});

let failed = 0;

for (const { name, callback } of tests) {
  try {
    callback();
    console.log(`PASS ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`FAIL ${name}`);
    console.error(error);
  }
}

if (failed > 0) {
  process.exitCode = 1;
} else {
  console.log(`All ${tests.length} tests passed.`);
}
