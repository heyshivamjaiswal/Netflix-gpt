

const lang = {
    en:{
        search: "Search",
        gptSearchPlaceholder: "What would you like to match today ?",
    },
    hindi:{
        search: "खोज",
       gptSearchPlaceholder:"आज आप क्या देखना चाहेंगे?"
    }, 
    spanish:{
        search: "buscar",
       gptSearchPlaceholder:"¿Qué te gustaría ver hoy?"
    }
}

export default lang;

export type LangKey = keyof typeof lang;
