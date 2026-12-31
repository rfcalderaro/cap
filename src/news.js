// Notícias guardam só chave e dados; o texto sai do idioma escolhido.
export function news(w,k,a){w.news.push({s:w.season,wk:w.week,k,...a});if(w.news.length>500)w.news.splice(0,100)}
