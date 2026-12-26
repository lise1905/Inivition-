import { useEffect, useRef, useState, type ReactNode } from 'react';
import { teams } from '../content';
import { celebrate } from '../lib/confetti';

type Team = 0 | 1;
const other = (team: Team): Team => (team === 0 ? 1 : 0);

function Scores({ scores, turn }: { scores: readonly [number, number]; turn: Team | null }) {
  return (
    <div className="scores">
      {teams.map((team, i) => (
        <div key={team.player} className={`score score-${i} ${turn === i ? 'score-turn' : ''}`}>
          <strong>{scores[i]}</strong>
          <span>{team.name}</span>
          <small>{team.side}</small>
        </div>
      ))}
    </div>
  );
}

const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

function TicTacToe() {
  const board = useRef<HTMLDivElement>(null);
  const [marks, setMarks] = useState<(Team | null)[]>(() => Array(9).fill(null));
  const [turn, setTurn] = useState<Team>(0);
  const [starter, setStarter] = useState<Team>(0);
  const [scores, setScores] = useState<[number, number]>([0, 0]);

  const won = lines.find(([a, b, c]) => marks[a] !== null && marks[a] === marks[b] && marks[a] === marks[c]);
  const over = Boolean(won) || !marks.includes(null);

  const play = (square: number) => {
    const next = marks.with(square, turn);
    setMarks(next);
    if (lines.some((line) => line.every((i) => next[i] === turn))) {
      setScores((s) => (turn === 0 ? [s[0] + 1, s[1]] : [s[0], s[1] + 1]));
      celebrate(board.current!);
    } else if (next.includes(null)) setTurn(other(turn));
  };
  const again = () => {
    setMarks(Array(9).fill(null));
    setTurn(other(starter));
    setStarter(other(starter));
  };

  return (
    <div className="game">
      <h3>Tic-tac-toe</h3>
      <p className="game-how">Two players, one phone. Three in a row wins for your team.</p>
      <Scores scores={scores} turn={over ? null : turn} />
      <p className="game-turn" role="status">
        {won ? `${teams[turn].player}’s team wins!` : over ? 'It’s a draw!' : `${teams[turn].player}’s turn`}
      </p>
      <div className="board" ref={board} role="group" aria-label="Tic-tac-toe board">
        {marks.map((mark, i) => (
          <button
            key={i}
            className={`${mark === null ? '' : `mark-${mark}`} ${won?.includes(i) ? 'mark-won' : ''}`}
            aria-label={`Square ${i + 1}${mark === null ? '' : `, ${teams[mark].player}`}`}
            disabled={mark !== null || over}
            onClick={() => play(i)}
          >
            {mark !== null && <span className="mark">{teams[mark].player}</span>}
          </button>
        ))}
      </div>
      <button className="button" onClick={again}>
        Play again
      </button>
    </div>
  );
}

const symbols: { name: string; art: ReactNode }[] = [
  { name: 'Rings', art: <g fill="none" stroke="#E5B842" strokeWidth="4.500"><circle cx="19" cy="26" r="11" /><circle cx="31" cy="26" r="11" /></g> },
  { name: 'Flower', art: <use href="#bloom" transform="translate(25 25) scale(.72)" /> },
  { name: 'Candle', art: <><path d="M19 22H31V43H19Z" fill="#FAF6F0" stroke="#B88A2D" /><use href="#flame" transform="translate(25 18) scale(.75)" /></> },
  { name: 'Bell', art: <><path d="M10 37Q15 32 15 23a10 11 0 0 1 20 0Q35 32 40 37Z" fill="#E5B842" stroke="#8F6718" /><circle cx="25" cy="41" r="3.500" fill="#B88A2D" /></> },
  { name: 'Church', art: <><path d="M12 43V24L25 13L38 24V43Z" fill="#F1E3C4" stroke="#B88A2D" /><path d="M25 13V4M21 7H29" stroke="#E5B842" strokeWidth="2.500" /><path d="M20 43V33a5 5 0 0 1 10 0V43Z" fill="#6B4322" /></> },
  { name: 'Minnu', art: <><path d="M8 5Q14 18 25 20Q36 18 42 5" fill="none" stroke="#E5B842" strokeWidth="2" strokeDasharray="3 1.500" /><path d="M25 20C31 15 39 20 36 29C34 36 29 39 25 45C21 39 16 36 14 29C11 20 19 15 25 20Z" fill="#E5B842" stroke="#8F6718" /><path d="M25 25V37M20 30H30" stroke="#FFF6D6" strokeWidth="2.500" strokeLinecap="round" /></> },
];

const inOrder = [...symbols.keys(), ...symbols.keys()];
function shuffle() {
  const cards = [...inOrder];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

function Pairs() {
  const table = useRef<HTMLDivElement>(null);
  const [cards, setCards] = useState(inOrder);
  const [found, setFound] = useState<Record<number, Team>>({});
  const [open, setOpen] = useState<number[]>([]);
  // The last pair that did not match keeps its pictures, so they stay visible while the cards turn back.
  const [closing, setClosing] = useState<number[]>([]);
  const [turn, setTurn] = useState<Team>(0);
  // Shuffle in the browser, so the prebuilt page and the live page start out identical.
  useEffect(() => setCards(shuffle()), []);

  useEffect(() => {
    if (open.length < 2) return;
    const [a, b] = open;
    const timer = setTimeout(
      () => {
        setOpen([]);
        if (cards[a] === cards[b]) setFound((f) => ({ ...f, [cards[a]]: turn }));
        else {
          setClosing(open);
          setTurn(other(turn));
        }
      },
      cards[a] === cards[b] ? 450 : 1000,
    );
    return () => clearTimeout(timer);
  }, [open, cards, turn]);

  const owners = Object.values(found);
  const scores = [owners.filter((t) => t === 0).length, owners.filter((t) => t === 1).length] as const;
  const over = owners.length === symbols.length;
  useEffect(() => {
    if (over) celebrate(table.current!);
  }, [over]);

  const again = () => {
    setFound({});
    setOpen([]);
    setClosing([]);
    setTurn(0);
    setCards(shuffle());
  };
  const result =
    scores[0] === scores[1] ? 'It’s a tie!' : `${teams[scores[0] > scores[1] ? 0 : 1].player}’s team wins!`;

  return (
    <div className="game">
      <h3>Find the pairs</h3>
      <p className="game-how">Turn over two cards. Match them to score and go again.</p>
      <Scores scores={scores} turn={over ? null : turn} />
      <p className="game-turn" role="status">
        {over ? result : `${teams[turn].player}’s turn`}
      </p>
      <div className="cards" ref={table} role="group" aria-label="Cards">
        {cards.map((symbol, i) => {
          const owner = found[symbol];
          const up = open.includes(i) || owner !== undefined;
          return (
            <button
              key={i}
              className={`card ${up ? 'card-up' : ''} ${owner === undefined ? '' : `card-found card-found-${owner}`}`}
              aria-label={up ? symbols[symbol].name : `Card ${i + 1}, face down`}
              disabled={up || open.length === 2}
              onClick={() => setOpen((cardsUp) => [...cardsUp, i])}
            >
              <span className="card-inner">
                <span className="card-back" />
                <span className="card-face">
                  {(up || closing.includes(i)) && (
                    <svg viewBox="0 0 50 50" aria-hidden="true">
                      {symbols[symbol].art}
                    </svg>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <button className="button" onClick={again}>
        Play again
      </button>
    </div>
  );
}

export default function Games() {
  // The last place with `data-rest` is where the auto scroll ends.
  return (
    <section className="games" id="games" aria-labelledby="games-title" data-rest={0}>
      <h2 id="games-title">Wedding games</h2>
      <p className="games-lead">Bride’s side or groom’s side? Pick a team and pass the phone.</p>
      <div className="games-tables">
        <TicTacToe />
        <Pairs />
      </div>
    </section>
  );
}
