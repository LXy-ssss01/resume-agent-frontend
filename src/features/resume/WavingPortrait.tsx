import './wavingPortrait.css';

export function WavingPortrait() {
  return (
    <figure className="waving-portrait">
      <svg viewBox="0 0 290 222" role="img" aria-label="刘芯妍的卡通形象，穿着浅黄色上衣挥手">
        <circle cx="137" cy="117" r="93" fill="#ffe4cb" />
        <ellipse cx="140" cy="209" rx="99" ry="9" fill="#e7a786" opacity=".28" />
        <path d="M67 168C47 147 64 119 61 90 57 45 91 22 129 25c44-4 72 23 73 62 1 29 16 62-4 83-23 19-110 17-131-2Z" fill="#392721" />
        <g className="portrait-arm">
          <path d="M173 177q28-3 47-35" fill="none" stroke="#b87939" strokeWidth="29" strokeLinecap="round" />
          <path d="M173 177q28-3 47-35" fill="none" stroke="#f8da81" strokeWidth="25" strokeLinecap="round" />
          <path d="M212 142c-5-6-10-13-10-20 0-4 5-5 7-1l5 6-3-21c-1-5 5-6 7-1l4 14 2-23c0-5 6-5 7 0l1 22 6-17c2-4 7-2 6 2l-3 21 5-8c3-4 7-1 5 4-6 17-12 25-24 28Z" fill="#ffd1ae" stroke="#9a5d49" strokeWidth="2" strokeLinejoin="round" />
        </g>
        <path d="M64 204q3-48 47-52h44q45 4 52 52Z" fill="#f8da81" stroke="#b87939" strokeWidth="2" />
        <path d="M117 144h31v16q-16 16-31 0Z" fill="#efb28e" />
        <path d="M81 90q-8-45 52-49 60 1 55 54l-5 24q-9 35-48 38-40-1-52-36Z" fill="#ffd1ae" stroke="#9a5d49" strokeWidth="2" />
        <path d="M66 104q3-30 10-47 16-30 55-26 58-3 66 55l-7 25q-8-36-24-54-3 30-24 36 10-16 8-29-10 22-29 27 10-15 10-30-15 25-42 38l-8 31Z" fill="#49322a" />
        <path d="M82 84q11-32 41-42m54 11q13 14 15 32" fill="none" stroke="#765244" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="106" cy="109" rx="6" ry="8" fill="#352621" /><ellipse cx="160" cy="109" rx="6" ry="8" fill="#352621" />
        <circle cx="108" cy="106" r="2" fill="white" /><circle cx="162" cy="106" r="2" fill="white" />
        <ellipse cx="97" cy="124" rx="10" ry="5" fill="#ec9a91" opacity=".55" /><ellipse cx="169" cy="124" rx="10" ry="5" fill="#ec9a91" opacity=".55" />
        <path d="M124 130q9 9 19 0" fill="none" stroke="#a84e47" strokeWidth="3" strokeLinecap="round" />
        <path d="M254 86l8-7m-3 20 11-1" fill="none" stroke="#ca602e" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <figcaption>Hello！</figcaption>
    </figure>
  );
}
