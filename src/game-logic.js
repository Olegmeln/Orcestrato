export const DEFAULT_CONFIG = {
  width: 12,
  height: 12,
  tickMs: 140
};

export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

function cloneSegment(segment) {
  return { x: segment.x, y: segment.y };
}

function isSamePosition(a, b) {
  return a.x === b.x && a.y === b.y;
}

function keyFor(position) {
  return `${position.x},${position.y}`;
}

export function placeFood(snake, config = DEFAULT_CONFIG, rng = Math.random) {
  const occupied = new Set(snake.map(keyFor));
  const openCells = [];

  for (let y = 0; y < config.height; y += 1) {
    for (let x = 0; x < config.width; x += 1) {
      const candidate = { x, y };
      if (!occupied.has(keyFor(candidate))) {
        openCells.push(candidate);
      }
    }
  }

  if (openCells.length === 0) {
    return null;
  }

  const index = Math.min(openCells.length - 1, Math.floor(rng() * openCells.length));
  return openCells[index];
}

export function createInitialState(config = DEFAULT_CONFIG, rng = Math.random) {
  const centerX = Math.floor(config.width / 2);
  const centerY = Math.floor(config.height / 2);
  const snake = [
    { x: centerX, y: centerY },
    { x: centerX - 1, y: centerY },
    { x: centerX - 2, y: centerY }
  ];

  return {
    config,
    snake,
    direction: DIRECTIONS.right,
    queuedDirection: DIRECTIONS.right,
    food: placeFood(snake, config, rng),
    score: 0,
    status: "ready"
  };
}

export function canTurn(currentDirection, nextDirection) {
  return !(
    currentDirection.x + nextDirection.x === 0 &&
    currentDirection.y + nextDirection.y === 0
  );
}

export function queueDirection(state, nextDirection) {
  if (!nextDirection) {
    return state;
  }

  if (!canTurn(state.direction, nextDirection)) {
    return state;
  }

  return {
    ...state,
    queuedDirection: nextDirection
  };
}

export function stepGame(state, rng = Math.random) {
  if (state.status === "game-over" || state.status === "paused") {
    return state;
  }

  const direction = canTurn(state.direction, state.queuedDirection)
    ? state.queuedDirection
    : state.direction;

  const nextHead = {
    x: state.snake[0].x + direction.x,
    y: state.snake[0].y + direction.y
  };

  const hitWall =
    nextHead.x < 0 ||
    nextHead.y < 0 ||
    nextHead.x >= state.config.width ||
    nextHead.y >= state.config.height;

  if (hitWall) {
    return {
      ...state,
      direction,
      status: "game-over"
    };
  }

  const willEat = state.food && isSamePosition(nextHead, state.food);
  const bodyToCheck = willEat ? state.snake : state.snake.slice(0, -1);
  const hitSelf = bodyToCheck.some((segment) => isSamePosition(segment, nextHead));

  if (hitSelf) {
    return {
      ...state,
      direction,
      status: "game-over"
    };
  }

  const nextSnake = [nextHead, ...state.snake.map(cloneSegment)];
  if (!willEat) {
    nextSnake.pop();
  }

  const nextFood = willEat ? placeFood(nextSnake, state.config, rng) : state.food;

  return {
    ...state,
    snake: nextSnake,
    direction,
    queuedDirection: direction,
    food: nextFood,
    score: state.score + (willEat ? 1 : 0),
    status: nextFood === null ? "won" : "running"
  };
}

export function togglePause(state) {
  if (state.status === "game-over" || state.status === "won") {
    return state;
  }

  return {
    ...state,
    status: state.status === "paused" ? "running" : "paused"
  };
}
