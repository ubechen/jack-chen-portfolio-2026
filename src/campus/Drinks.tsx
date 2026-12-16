import { drinks, type Drink, type Snack } from './menu';
export function DrinkIcon({ type }: { type: Drink }) {
  const { liquid } = drinks[type];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 56 56"
      fill="none"
      stroke="#22384b"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="28" cy="47" rx="21" ry="3" fill="#1e3345" opacity=".1" stroke="none" />
      {type === '美式咖啡' && (
        <>
          <path d="M36 23h5c11 0 10 16-2 16h-4" strokeWidth="3.4" />
          <path d="M10 19h29v16q0 10-10 10h-9q-10 0-10-10z" fill="#f4b842" />
          <ellipse cx="24.5" cy="19" rx="14.5" ry="4.6" fill={liquid} />
          <path d="m16 28v7q0 3 3 4" stroke="#fff8e9" />
          <path d="M21 10c-3-3 3-4 0-7m8 7c-3-3 3-4 0-7" />
        </>
      )}
      {type === '拿鐵' && (
        <>
          <path d="M12 12h32l-4 30q-.4 4-5 4H21q-4.6 0-5-4z" fill="#fffaf0" />
          <path d="m15 17 26 0-3 23H18Z" fill={liquid} stroke="none" />
          <path d="M16 25q11-6 24 0l-2 15H18Z" fill="#ead0aa" stroke="none" />
          <ellipse cx="28" cy="12" rx="16" ry="5.7" fill="#ae663d" />
          <path d="M28 15Q15 9 25 9q2 0 3 2 1-2 3-2 10 0-3 6" fill="#fffaf0" stroke="none" />
          <path d="m20 21 1 12" stroke="white" />
        </>
      )}
      {type === '卡布奇諾' && (
        <>
          <path d="M42 22c14-3 10 14-6 12" strokeWidth="3.3" />
          <ellipse cx="26" cy="43" rx="21" ry="4" fill="#f8fcff" />
          <path d="M7 20h37q-2 17-13 21H20Q9 37 7 20" fill="#78acce" />
          <ellipse cx="25.5" cy="20" rx="18.5" ry="6.8" fill="#ac6439" />
          <path d="M12 19q0-7 7-7 6-12 14-2 6 0 7 9-11 8-28 0Z" fill="#fffaf0" />
          <path d="M24 14h.1m5 4h.1m3-5h.1m-13 5h.1" stroke="#b07144" />
        </>
      )}
      {type === '鮮奶茶' && (
        <>
          <path d="M13 14h29l-3 29q-1 4-5 4H21q-4 0-5-4z" fill="#fff9e9" />
          <path d="M16 20q7 3 12 0t11 0l-2 22H19Z" stroke="none" fill={liquid} />
          <path d="M31 14 37 4h9" />
          <rect x="10" y="12" width="35" height="5" rx="2" fill="#fffdf7" />
          <path d="m21 24 1 10" stroke="#fbe6bf" />
          <path d="M29 39q-3-13 16-14 0 17-16 14Z" fill="#80b58e" />
          <path d="m27 42 11-10" />
        </>
      )}
    </svg>
  );
}
export function DrinkMenu({ selection, choose }: { selection?: Drink; choose: (drink: Drink) => void }) {
  return (
    <div className="cp-drinks" role="group" aria-label="飲品選單">
      {(Object.keys(drinks) as Drink[]).map((id) => (
        <button
          key={id}
          aria-label={id}
          disabled={!!selection}
          aria-pressed={selection === id}
          onClick={() => choose(id)}
        >
          <i style={{ background: drinks[id].tint }}>
            <DrinkIcon type={id} />
          </i>
          <span>
            {id}
            <small>{drinks[id].english}</small>
          </span>
        </button>
      ))}
    </div>
  );
}

export function SnackIcon({ type }: { type: Snack }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 56 56"
      stroke="#263947"
      strokeWidth="2.1"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <ellipse cx="28" cy="47" rx="23" ry="3" fill="#172e4516" stroke="none" />
      {type === '餅乾' && (
        <g>
          <circle cx="24" cy="25" r="18" fill="#cc8952" />
          <circle cx="33" cy="31" r="17" fill="#f4bf74" />
          {[
            [15, 23],
            [23, 15],
            [30, 24],
            [41, 31],
            [26, 35],
            [35, 41],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="2.6" stroke="none" fill="#643f31" />
          ))}
        </g>
      )}
      {type === '三明治' && (
        <g>
          <path d="M5 28 29 15 51 35 27 47 5 40Z" fill="#d39554" />
          <path d="M5 34 29 12 51 28 47 37 28 43Z" fill="#89bb73" />
          <path d="M5 29 31 11 51 27 26 39Z" fill="#ef7752" />
          <path d="M5 24 29 8 51 23 51 29 28 36 5 30Z" fill="#ffe1a1" />
          <path d="M5 24 28 30 51 23" fill="none" />
        </g>
      )}
      {type.includes('薯條') && (
        <g transform={type === '薯條' ? '' : 'translate(24 1) scale(.61 .84)'} fill="#ffcf4d">
          <path d="M14 32 8 12 14 10 21 29 M20 30 16 6 23 5 26 30 M26 26 27 10H34V30 M33 29 40 5 46 8 40 31" />
          <path d="M8 20Q28 33 48 20L43 46H13Z" fill="#de6849" />
          <circle cx="28" cy="35" r="5" fill="#fff6d4" />
        </g>
      )}
      {type.includes('漢堡') && (
        <g transform={type === '漢堡' ? '' : 'translate(-1 10) scale(.8)'} fill="#efae55">
          <rect x="8" y="34" width="40" height="12" rx="6" />
          <rect x="6" y="26" width="44" height="11" rx="5" fill="#88533b" />
          <path d="M6 25H49L35 34 22 29 8 31Z" fill="#ffda4a" />
          <path d="M5 24 12 29 19 25 29 29 37 25 45 28 51 23 45 19H9Z" fill="#80b869" />
          <path d="M7 22C7 2 49 2 49 22Z" />
          <path d="m17 16 2-1m8-2h2m7 3h2" stroke="#fff4cb" />
        </g>
      )}
    </svg>
  );
}
