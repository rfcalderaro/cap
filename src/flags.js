// Bandeiras simples, desenhadas (o Windows não mostra as bandeiras em emoji).
const V=(a,b,c)=>`<path fill="${a}" d="M0 0h20v40H0z"/><path fill="${b}" d="M20 0h20v40H20z"/><path fill="${c}" d="M40 0h20v40H40z"/>`,F={
BR:'<path fill="#1b8f4e" d="M0 0h60v40H0z"/><path fill="#f7d117" d="M30 5l24 15-24 15L6 20z"/><circle cx="30" cy="20" r="8.5" fill="#1b3f8b"/>',
EN:'<path fill="#fff" d="M0 0h60v40H0z"/><path fill="#cf142b" d="M25 0h10v40H25zM0 15h60v10H0z"/>',
ES:'<path fill="#c60b1e" d="M0 0h60v40H0z"/><path fill="#ffc400" d="M0 10h60v20H0z"/>',
IT:V('#1b8f4e','#fff','#ce2b37'),FR:V('#1b3f8b','#fff','#ef4135'),
DE:'<path fill="#101113" d="M0 0h60v14H0z"/><path fill="#dd0000" d="M0 13.3h60v13.4H0z"/><path fill="#ffce00" d="M0 26.7h60V40H0z"/>'};
export const flag=(cc,w=66)=>`<svg class="flg" viewBox="0 0 60 40" width="${w}" height="${Math.round(w*2/3)}" aria-hidden="true">${F[cc]||''}</svg>`;
